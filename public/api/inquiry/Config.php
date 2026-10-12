<?php
declare(strict_types=1);

defined('BSI_INQUIRY') || exit;

/**
 * Loads the server-only configuration array. Secrets never live in the repository or the
 * public bundle: the file is placed outside the web root (or referenced by BSI_INQUIRY_CONFIG).
 */
final class Config
{
    /** @var array<string, mixed> */
    private array $c;

    /** @param array<string, mixed> $c */
    private function __construct(array $c)
    {
        $this->c = $c;
    }

    public static function load(): self
    {
        $candidates = [];
        $env = getenv('BSI_INQUIRY_CONFIG');
        if (is_string($env) && $env !== '') {
            $candidates[] = $env;
        }
        $root = $_SERVER['DOCUMENT_ROOT'] ?? '';
        if (is_string($root) && $root !== '') {
            $candidates[] = dirname(rtrim($root, '/\\')) . DIRECTORY_SEPARATOR . 'bsi-inquiry-config.php';
        }
        foreach ($candidates as $path) {
            if (is_file($path) && is_readable($path)) {
                $c = require $path;
                if (is_array($c)) {
                    return new self($c);
                }
            }
        }
        throw new RuntimeException('Project-inquiry configuration file not found.');
    }

    /** Dot-path lookup, e.g. get('mail.smtp.host'). */
    public function get(string $path, mixed $default = null): mixed
    {
        $node = $this->c;
        foreach (explode('.', $path) as $key) {
            if (!is_array($node) || !array_key_exists($key, $node)) {
                return $default;
            }
            $node = $node[$key];
        }
        return $node;
    }

    /** @return array<string, mixed> */
    public static function options(): array
    {
        static $opts = null;
        if ($opts === null) {
            $raw = file_get_contents(__DIR__ . '/options.json');
            $opts = is_string($raw) ? json_decode($raw, true) : null;
            if (!is_array($opts)) {
                throw new RuntimeException('options.json is missing or invalid.');
            }
        }
        return $opts;
    }

    /** @return string[] */
    public static function ids(string $group): array
    {
        return array_map(static fn (array $o): string => (string) $o['id'], self::options()[$group] ?? []);
    }

    public static function label(string $group, string $id): string
    {
        foreach (self::options()[$group] ?? [] as $o) {
            if ($o['id'] === $id) {
                return (string) $o['label'];
            }
        }
        return $id;
    }

    public static function limit(string $key): int
    {
        return (int) (self::options()['limits'][$key] ?? 0);
    }
}
