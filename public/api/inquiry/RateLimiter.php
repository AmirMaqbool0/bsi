<?php
declare(strict_types=1);

defined('BSI_INQUIRY') || exit;

/**
 * Per-client request limiter backed by the database. Client IPs are stored only as a keyed
 * HMAC (never in plain text), and old attempt rows are pruned opportunistically.
 */
final class RateLimiter
{
    public function __construct(private PDO $pdo, private Config $config)
    {
    }

    public function ipHash(): string
    {
        $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
        $salt = (string) $this->config->get('security.ip_salt', '');
        return hash_hmac('sha256', $ip, $salt !== '' ? $salt : 'bsi-inquiry');
    }

    /** Records this attempt and returns false when the client has exceeded the limit. */
    public function hit(string $ipHash): bool
    {
        $max = (int) $this->config->get('security.rate_limit.max', 5);
        $window = (int) $this->config->get('security.rate_limit.window_seconds', 600);
        $since = gmdate('Y-m-d H:i:s', time() - $window);

        $count = $this->pdo->prepare('SELECT COUNT(*) FROM inquiry_attempts WHERE ip_hash = ? AND created_at >= ?');
        $count->execute([$ipHash, $since]);
        $n = (int) $count->fetchColumn();

        $this->pdo->prepare('INSERT INTO inquiry_attempts (ip_hash, created_at) VALUES (?, ?)')
            ->execute([$ipHash, Db::now()]);

        if (random_int(1, 50) === 1) {
            $this->pdo->prepare('DELETE FROM inquiry_attempts WHERE created_at < ?')
                ->execute([gmdate('Y-m-d H:i:s', time() - 86400)]);
        }
        return $n < $max;
    }
}
