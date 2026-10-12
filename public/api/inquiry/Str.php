<?php
declare(strict_types=1);

defined('BSI_INQUIRY') || exit;

/** Small multibyte-safe string helpers (fall back gracefully if mbstring is missing). */
final class Str
{
    public static function len(string $s): int
    {
        return function_exists('mb_strlen') ? mb_strlen($s, 'UTF-8') : strlen($s);
    }

    public static function cut(string $s, int $max): string
    {
        if (self::len($s) <= $max) {
            return $s;
        }
        return function_exists('mb_substr') ? mb_substr($s, 0, $max, 'UTF-8') : substr($s, 0, $max);
    }

    /** Single-line text: strip control characters, collapse whitespace, trim. */
    public static function line(mixed $v): string
    {
        if (!is_string($v)) {
            return '';
        }
        $v = self::validUtf8($v);
        $v = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $v) ?? '';
        $v = preg_replace('/\s+/u', ' ', $v) ?? '';
        return trim($v);
    }

    /** Multi-line text: keep newlines, strip other control characters, limit blank runs. */
    public static function text(mixed $v): string
    {
        if (!is_string($v)) {
            return '';
        }
        $v = self::validUtf8($v);
        $v = str_replace(["\r\n", "\r"], "\n", $v);
        $v = preg_replace('/[\x00-\x08\x0B-\x1F\x7F]+/u', '', $v) ?? '';
        $v = preg_replace("/\n{3,}/", "\n\n", $v) ?? '';
        return trim($v);
    }

    private static function validUtf8(string $v): string
    {
        if (preg_match('//u', $v) === 1) {
            return $v;
        }
        return function_exists('mb_convert_encoding') ? (string) mb_convert_encoding($v, 'UTF-8', 'UTF-8') : '';
    }

    /** Value safe for a mail header: no CR/LF (prevents header injection). */
    public static function header(string $v): string
    {
        return trim(str_replace(["\r", "\n"], ' ', $v));
    }

    public static function e(string $v): string
    {
        return htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }
}
