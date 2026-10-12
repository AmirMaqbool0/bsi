<?php
declare(strict_types=1);

defined('BSI_INQUIRY') || exit;

/** Minimal JSON/HTTP helpers. Error bodies never contain internal details. */
final class Http
{
    public const MAX_BODY_BYTES = 32768;

    /** @param array<string, mixed> $body */
    public static function json(int $status, array $body): void
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        header('X-Content-Type-Options: nosniff');
        $out = (string) json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        // An explicit length lets the client finish reading before post-response work runs.
        header('Content-Length: ' . strlen($out));
        echo $out;
    }

    /**
     * Same-origin requests are always allowed. Cross-origin requests are allowed only for
     * origins listed in security.allowed_origins (e.g. the local `next dev` server).
     * Returns false when the request must be rejected.
     */
    public static function cors(Config $config): bool
    {
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
        if (!is_string($origin) || $origin === '') {
            return true;
        }
        $host = $_SERVER['HTTP_HOST'] ?? '';
        $originHost = parse_url($origin, PHP_URL_HOST) . (parse_url($origin, PHP_URL_PORT) ? ':' . parse_url($origin, PHP_URL_PORT) : '');
        if ($originHost === $host) {
            return true;
        }
        $allowed = (array) $config->get('security.allowed_origins', []);
        if (!in_array($origin, $allowed, true)) {
            return false;
        }
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Methods: POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type');
        header('Access-Control-Max-Age: 600');
        return true;
    }

    /** @return array<string, mixed>|null */
    public static function readJson(): ?array
    {
        $len = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
        if ($len > self::MAX_BODY_BYTES) {
            return null;
        }
        $raw = file_get_contents('php://input', false, null, 0, self::MAX_BODY_BYTES + 1);
        if (!is_string($raw) || $raw === '' || strlen($raw) > self::MAX_BODY_BYTES) {
            return null;
        }
        $data = json_decode($raw, true, 8);
        return is_array($data) ? $data : null;
    }

    /** Send the response to the client now and keep running (for post-response work). */
    public static function finish(): void
    {
        ignore_user_abort(true);
        if (function_exists('fastcgi_finish_request')) {
            fastcgi_finish_request();
            return;
        }
        if (function_exists('litespeed_finish_request')) {
            litespeed_finish_request();
            return;
        }
        while (ob_get_level() > 0) {
            ob_end_flush();
        }
        flush();
    }
}
