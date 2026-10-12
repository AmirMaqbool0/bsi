<?php
declare(strict_types=1);

defined('BSI_INQUIRY') || exit;

/**
 * Outbox-style notifications. Rows in inquiry_notifications are written in the same
 * transaction as the inquiry; delivery happens afterwards (after the visitor already has
 * their response) and is retried by notify-retry.php. A delivery failure never affects the
 * stored lead — it is recorded on the row (status/attempts/last_error) and in the error log.
 */
final class Notifier
{
    public const MAX_ATTEMPTS = 5;

    public function __construct(private PDO $pdo, private Config $config, private ?Mailer $mailer)
    {
    }

    /** Queue rows for a freshly inserted inquiry (call inside the insert transaction). */
    public function queue(int $inquiryId, string $leadEmail): void
    {
        $now = Db::now();
        $stmt = $this->pdo->prepare(
            'INSERT INTO inquiry_notifications (inquiry_id, kind, recipient, status, attempts, created_at, updated_at)
             VALUES (?, ?, ?, \'pending\', 0, ?, ?)'
        );
        foreach ((array) $this->config->get('mail.internal_to', []) as $to) {
            if (is_string($to) && filter_var($to, FILTER_VALIDATE_EMAIL)) {
                $stmt->execute([$inquiryId, 'internal', $to, $now, $now]);
            }
        }
        if ($this->config->get('mail.send_confirmation', false) === true) {
            $stmt->execute([$inquiryId, 'confirmation', $leadEmail, $now, $now]);
        }
    }

    /** Attempt delivery of due notifications (optionally only for one inquiry). Returns [sent, failed]. */
    public function deliver(?int $inquiryId = null): array
    {
        if ($this->mailer === null) {
            return [0, 0]; // transport 'none': leave rows pending
        }
        // Notification columns are aliased so the inquiry's own columns (id, status…) can't shadow them.
        $sql = 'SELECT i.*, n.id AS n_id, n.kind AS n_kind, n.recipient AS n_recipient
                FROM inquiry_notifications n JOIN project_inquiries i ON i.id = n.inquiry_id
                WHERE n.status IN (\'pending\', \'failed\') AND n.attempts < ?';
        $args = [self::MAX_ATTEMPTS];
        if ($inquiryId !== null) {
            $sql .= ' AND n.inquiry_id = ?';
            $args[] = $inquiryId;
        }
        $rows = $this->pdo->prepare($sql . ' ORDER BY n.id LIMIT 50');
        $rows->execute($args);

        $sent = 0;
        $failed = 0;
        foreach ($rows->fetchAll() as $row) {
            $nid = (int) $row['n_id'];
            try {
                [$subject, $text, $html, $replyTo] = $row['n_kind'] === 'internal'
                    ? $this->internalEmail($row)
                    : $this->confirmationEmail($row);
                $this->mailer->send((string) $row['n_recipient'], $subject, $text, $html, $replyTo);
                $this->pdo->prepare('UPDATE inquiry_notifications SET status = \'sent\', attempts = attempts + 1, last_error = NULL, sent_at = ?, updated_at = ? WHERE id = ?')
                    ->execute([Db::now(), Db::now(), $nid]);
                $sent++;
            } catch (Throwable $e) {
                $err = Str::cut($e->getMessage(), 480);
                $this->pdo->prepare('UPDATE inquiry_notifications SET status = \'failed\', attempts = attempts + 1, last_error = ?, updated_at = ? WHERE id = ?')
                    ->execute([$err, Db::now(), $nid]);
                error_log("[bsi-inquiry] notification {$nid} ({$row['n_kind']}) for {$row['reference']} failed: {$err}");
                $failed++;
            }
        }
        return [$sent, $failed];
    }

    /** @param array<string, mixed> $r @return array{0:string,1:string,2:string,3:?string} */
    private function internalEmail(array $r): array
    {
        $services = $this->labels('services', $r['services']);
        $types = $this->labels('projectTypes', $r['project_types']);
        $goals = $this->labels('goals', $r['goals']);
        $title = $r['project_name'] ?: ($types !== '' ? $types : ($services !== '' ? $services : 'New lead'));
        $subject = 'New Project Inquiry — ' . Str::cut((string) $title, 80);

        $fields = [
            'Reference' => $r['reference'],
            'Name' => $r['full_name'],
            'Email' => $r['email'],
            'Company' => $r['company_name'],
            'Website' => $r['website'],
            'Phone' => $r['phone'],
            'Country / region' => $r['country'],
            'Preferred contact' => $r['preferred_contact'] ? Config::label('contactMethods', (string) $r['preferred_contact']) : null,
            'Services' => $services,
            'Project name' => $r['project_name'],
            'Project type' => $types,
            'Goals' => $goals,
            'Budget' => $r['budget_range'] ? Config::label('budgets', (string) $r['budget_range']) : null,
            'Timeline' => $r['timeline'] ? Config::label('timelines', (string) $r['timeline']) : null,
            'Priority' => $r['priority'] ? Config::label('priorities', (string) $r['priority']) : null,
            'Source page' => $r['source_page'],
            'Source CTA' => $r['source_cta'],
            'Campaign' => implode(' / ', array_filter([$r['utm_source'], $r['utm_medium'], $r['utm_campaign']])) ?: null,
            'Lead score' => $r['lead_score'] . ' (internal prioritisation aid)',
            'Submitted (UTC)' => $r['created_at'],
        ];
        $fields = array_filter($fields, static fn ($v) => $v !== null && $v !== '');

        $text = '';
        $rowsHtml = '';
        foreach ($fields as $k => $v) {
            $text .= "{$k}: {$v}\n";
            $rowsHtml .= '<tr><td style="padding:6px 16px 6px 0;color:#5b6b80;vertical-align:top;white-space:nowrap">'
                . Str::e($k) . '</td><td style="padding:6px 0;color:#0b1a2e">' . Str::e((string) $v) . '</td></tr>';
        }
        $desc = (string) $r['project_description'];
        $text .= "\nProject description:\n{$desc}\n";
        $html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5">'
            . '<h2 style="margin:0 0 12px;font-size:18px">New project inquiry</h2>'
            . '<table cellspacing="0" cellpadding="0">' . $rowsHtml . '</table>'
            . '<h3 style="margin:20px 0 6px;font-size:15px">Project description</h3>'
            . '<p style="margin:0;white-space:pre-wrap">' . nl2br(Str::e($desc)) . '</p></div>';

        return [$subject, $text, $html, (string) $r['email']];
    }

    /** @param array<string, mixed> $r @return array{0:string,1:string,2:string,3:?string} */
    private function confirmationEmail(array $r): array
    {
        $site = (string) $this->config->get('site.name', 'BSi Innovation');
        $name = (string) $r['full_name'];
        $subject = "We've received your project inquiry";
        $text = "Hi {$name},\n\nThanks for reaching out to {$site}. We've received your project inquiry "
            . "(reference {$r['reference']}) and our team will review the details.\n\n— {$site}\n";
        $html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#0b1a2e">'
            . '<p>Hi ' . Str::e($name) . ',</p>'
            . '<p>Thanks for reaching out to ' . Str::e($site) . '. We&rsquo;ve received your project inquiry '
            . '(reference <strong>' . Str::e((string) $r['reference']) . '</strong>) and our team will review the details.</p>'
            . '<p>&mdash; ' . Str::e($site) . '</p></div>';
        $replyTo = (string) $this->config->get('mail.reply_to', '');
        return [$subject, $text, $html, $replyTo !== '' ? $replyTo : null];
    }

    private function labels(string $group, mixed $json): string
    {
        $ids = is_string($json) ? json_decode($json, true) : null;
        if (!is_array($ids)) {
            return '';
        }
        return implode(', ', array_map(static fn ($id) => Config::label($group, (string) $id), $ids));
    }
}
