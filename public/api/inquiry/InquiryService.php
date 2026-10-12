<?php
declare(strict_types=1);

defined('BSI_INQUIRY') || exit;

/**
 * Persists a validated inquiry. Persistence is the primary operation: the visitor is told
 * the inquiry was received only after the transaction commits. Retries carrying the same
 * idempotency key return the original reference instead of creating a duplicate.
 */
final class InquiryService
{
    public function __construct(private PDO $pdo, private Notifier $notifier)
    {
    }

    /**
     * @param array<string, mixed> $d validated data
     * @return array{id: int, reference: string, replayed: bool}
     */
    public function store(array $d, string $ipHash, array $spamFlags): array
    {
        $existing = $this->findByKey($d['idempotencyKey']);
        if ($existing !== null) {
            return $existing + ['replayed' => true];
        }

        $score = LeadScore::compute($d);
        $now = Db::now();
        $json = static fn (array $v): string => (string) json_encode(array_values($v), JSON_UNESCAPED_SLASHES);

        for ($attempt = 0; $attempt < 3; $attempt++) {
            $reference = self::reference();
            $this->pdo->beginTransaction();
            try {
                $stmt = $this->pdo->prepare(
                    'INSERT INTO project_inquiries (
                        reference, idempotency_key, status, full_name, email, company_name, website, phone, country,
                        preferred_contact, services, project_name, project_description, project_types, goals,
                        budget_range, timeline, priority, source_page, source_cta, utm_source, utm_medium, utm_campaign,
                        lead_score, score_breakdown, spam_flags, ip_hash, created_at, updated_at
                    ) VALUES (?, ?, \'new\', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
                );
                $stmt->execute([
                    $reference, $d['idempotencyKey'], $d['fullName'], $d['email'], $d['companyName'], $d['website'],
                    $d['phone'], $d['country'], $d['preferredContact'], $json($d['services']), $d['projectName'],
                    $d['projectDescription'], $json($d['projectTypes']), $json($d['goals']), $d['budgetRange'],
                    $d['timeline'], $d['priority'], $d['sourcePage'], $d['sourceCta'], $d['utmSource'],
                    $d['utmMedium'], $d['utmCampaign'], $score['score'],
                    (string) json_encode((object) $score['breakdown']), $json($spamFlags), $ipHash, $now, $now,
                ]);
                $id = (int) $this->pdo->lastInsertId();
                $this->notifier->queue($id, (string) $d['email']);
                $this->pdo->commit();
                return ['id' => $id, 'reference' => $reference, 'replayed' => false];
            } catch (PDOException $e) {
                $this->pdo->rollBack();
                if (!self::isUniqueViolation($e)) {
                    throw $e;
                }
                // Either a concurrent retry with the same key won the race, or (very rarely)
                // the random reference collided — resolve the first, retry the second.
                $existing = $this->findByKey($d['idempotencyKey']);
                if ($existing !== null) {
                    return $existing + ['replayed' => true];
                }
            }
        }
        throw new RuntimeException('Could not allocate an inquiry reference.');
    }

    /** @return array{id: int, reference: string}|null */
    private function findByKey(string $key): ?array
    {
        $stmt = $this->pdo->prepare('SELECT id, reference FROM project_inquiries WHERE idempotency_key = ?');
        $stmt->execute([$key]);
        $row = $stmt->fetch();
        return $row ? ['id' => (int) $row['id'], 'reference' => (string) $row['reference']] : null;
    }

    /** Public reference such as BSI-261012-7K3QX — random, not the database id. */
    private static function reference(): string
    {
        $alphabet = '23456789ABCDEFGHJKMNPQRSTVWXYZ';
        $suffix = '';
        for ($i = 0; $i < 5; $i++) {
            $suffix .= $alphabet[random_int(0, strlen($alphabet) - 1)];
        }
        return 'BSI-' . gmdate('ymd') . '-' . $suffix;
    }

    private static function isUniqueViolation(PDOException $e): bool
    {
        $info = $e->errorInfo ?? [];
        return ($info[0] ?? '') === '23000' || ($info[1] ?? 0) === 1062 || str_contains($e->getMessage(), 'UNIQUE');
    }
}
