<?php
declare(strict_types=1);

defined('BSI_INQUIRY') || exit;

/**
 * Mail transport adapter. Chosen by mail.transport in the server config:
 *   smtp — authenticated SMTP (STARTTLS on 587 or implicit TLS on 465). Recommended.
 *   mail — PHP's mail() (only if the host has a working local MTA).
 *   none — delivery disabled; notifications stay 'pending' until a transport is configured.
 */
interface Mailer
{
    /** @throws RuntimeException on delivery failure */
    public function send(string $to, string $subject, string $text, string $html, ?string $replyTo = null): void;
}

final class MailerFactory
{
    public static function make(Config $config): ?Mailer
    {
        $from = (string) $config->get('mail.from_email', '');
        $fromName = (string) $config->get('mail.from_name', 'BSi Innovation');
        return match ((string) $config->get('mail.transport', 'none')) {
            'smtp' => new SmtpMailer($config, $from, $fromName),
            'mail' => new NativeMailer($from, $fromName),
            default => null,
        };
    }
}

/** Builds a multipart/alternative MIME message shared by both transports. */
final class MimeMessage
{
    /** @return array{headers: string[], body: string} */
    public static function build(string $from, string $fromName, string $to, string $subject, string $text, string $html, ?string $replyTo): array
    {
        $boundary = 'bsi-' . bin2hex(random_bytes(12));
        $domain = substr(strrchr($from, '@') ?: '@localhost', 1);
        $headers = [
            'Date: ' . date(DATE_RFC2822),
            'From: ' . self::addr($from, $fromName),
            'To: ' . Str::header($to),
            'Subject: ' . self::encode(Str::header($subject)),
            'Message-ID: <' . bin2hex(random_bytes(16)) . '@' . Str::header($domain) . '>',
            'MIME-Version: 1.0',
            'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
        ];
        if ($replyTo !== null && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
            $headers[] = 'Reply-To: ' . Str::header($replyTo);
        }
        $body = "--{$boundary}\r\n"
            . "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($text)) . "\r\n"
            . "--{$boundary}\r\n"
            . "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($html)) . "\r\n"
            . "--{$boundary}--\r\n";
        return ['headers' => $headers, 'body' => $body];
    }

    private static function addr(string $email, string $name): string
    {
        return self::encode(Str::header($name)) . ' <' . Str::header($email) . '>';
    }

    private static function encode(string $v): string
    {
        return preg_match('/[^\x20-\x7E]/', $v) === 1 ? '=?UTF-8?B?' . base64_encode($v) . '?=' : $v;
    }
}

final class NativeMailer implements Mailer
{
    public function __construct(private string $from, private string $fromName)
    {
    }

    public function send(string $to, string $subject, string $text, string $html, ?string $replyTo = null): void
    {
        $m = MimeMessage::build($this->from, $this->fromName, $to, $subject, $text, $html, $replyTo);
        $headers = array_values(array_filter($m['headers'], static fn ($h) => !str_starts_with($h, 'To:') && !str_starts_with($h, 'Subject:')));
        $subjectLine = substr((string) current(array_filter($m['headers'], static fn ($h) => str_starts_with($h, 'Subject:'))), 9);
        if (!mail(Str::header($to), $subjectLine, $m['body'], implode("\r\n", $headers))) {
            throw new RuntimeException('mail() returned false');
        }
    }
}

final class SmtpMailer implements Mailer
{
    /** @var resource|null */
    private $sock = null;

    public function __construct(private Config $config, private string $from, private string $fromName)
    {
    }

    public function send(string $to, string $subject, string $text, string $html, ?string $replyTo = null): void
    {
        $host = (string) $this->config->get('mail.smtp.host', '');
        $port = (int) $this->config->get('mail.smtp.port', 587);
        $enc = (string) $this->config->get('mail.smtp.encryption', 'tls'); // tls | ssl | none
        $timeout = (int) $this->config->get('mail.smtp.timeout', 15);
        if ($host === '' || $this->from === '') {
            throw new RuntimeException('SMTP host or from address not configured');
        }

        $remote = ($enc === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
        $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'SNI_enabled' => true]]);
        $sock = @stream_socket_client($remote, $errno, $errstr, $timeout, STREAM_CLIENT_CONNECT, $ctx);
        if ($sock === false) {
            throw new RuntimeException("SMTP connect failed ({$errno})");
        }
        $this->sock = $sock;
        stream_set_timeout($sock, $timeout);

        try {
            $this->expect(220);
            $ehlo = 'EHLO ' . (gethostname() ?: 'localhost');
            $this->cmd($ehlo, 250);
            if ($enc === 'tls') {
                $this->cmd('STARTTLS', 220);
                if (!stream_socket_enable_crypto($sock, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) {
                    throw new RuntimeException('STARTTLS negotiation failed');
                }
                $this->cmd($ehlo, 250);
            }
            $user = (string) $this->config->get('mail.smtp.username', '');
            if ($user !== '') {
                $this->cmd('AUTH LOGIN', 334);
                $this->cmd(base64_encode($user), 334);
                $this->cmd(base64_encode((string) $this->config->get('mail.smtp.password', '')), 235, true);
            }
            $this->cmd('MAIL FROM:<' . Str::header($this->from) . '>', 250);
            $this->cmd('RCPT TO:<' . Str::header($to) . '>', [250, 251]);
            $this->cmd('DATA', 354);
            $m = MimeMessage::build($this->from, $this->fromName, $to, $subject, $text, $html, $replyTo);
            $data = implode("\r\n", $m['headers']) . "\r\n\r\n" . $m['body'];
            $data = preg_replace('/^\./m', '..', str_replace(["\r\n", "\n"], ["\n", "\r\n"], $data)) ?? $data;
            $this->write($data . "\r\n.");
            $this->expect(250);
            $this->cmd('QUIT', 221);
        } finally {
            fclose($sock);
            $this->sock = null;
        }
    }

    /** @param int|int[] $ok */
    private function cmd(string $line, int|array $ok, bool $secret = false): void
    {
        $this->write($line);
        $this->expect($ok, $secret);
    }

    private function write(string $line): void
    {
        if (@fwrite($this->sock, $line . "\r\n") === false) {
            throw new RuntimeException('SMTP write failed');
        }
    }

    /** @param int|int[] $ok */
    private function expect(int|array $ok, bool $secret = false): void
    {
        $reply = '';
        while (($line = fgets($this->sock, 1024)) !== false) {
            $reply .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        $code = (int) substr($reply, 0, 3);
        if (!in_array($code, (array) $ok, true)) {
            // Never echo credentials; keep the provider message short.
            $msg = $secret ? 'authentication rejected' : Str::cut(trim(preg_replace('/\s+/', ' ', $reply) ?? ''), 160);
            throw new RuntimeException("SMTP {$code}: {$msg}");
        }
    }
}
