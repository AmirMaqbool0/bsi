<?php
declare(strict_types=1);

defined('BSI_INQUIRY') || exit;

/**
 * PDO connection + schema. MySQL/MariaDB in production; SQLite is supported for small hosts
 * and local testing. Every query in this backend uses prepared statements.
 */
final class Db
{
    public static function connect(Config $config): PDO
    {
        $driver = (string) $config->get('db.driver', 'mysql');
        $opts = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ];
        if ($driver === 'sqlite') {
            $path = (string) $config->get('db.sqlite_path', '');
            if ($path === '') {
                throw new RuntimeException('db.sqlite_path is not configured.');
            }
            $pdo = new PDO('sqlite:' . $path, null, null, $opts);
            $pdo->exec('PRAGMA foreign_keys = ON');
            $pdo->exec('PRAGMA busy_timeout = 5000');
        } else {
            $dsn = sprintf(
                'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
                (string) $config->get('db.host', 'localhost'),
                (int) $config->get('db.port', 3306),
                (string) $config->get('db.name', '')
            );
            $pdo = new PDO($dsn, (string) $config->get('db.user', ''), (string) $config->get('db.pass', ''), $opts);
        }
        if ($config->get('db.auto_migrate', false) === true) {
            self::migrate($pdo);
        }
        return $pdo;
    }

    public static function isSqlite(PDO $pdo): bool
    {
        return $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite';
    }

    public static function now(): string
    {
        return gmdate('Y-m-d H:i:s');
    }

    /** Creates the tables if they do not exist (idempotent). */
    public static function migrate(PDO $pdo): void
    {
        foreach (self::isSqlite($pdo) ? self::sqliteSchema() : self::mysqlSchema() as $sql) {
            $pdo->exec($sql);
        }
    }

    /** @return string[] */
    private static function mysqlSchema(): array
    {
        return [
            "CREATE TABLE IF NOT EXISTS project_inquiries (
              id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
              reference VARCHAR(24) NOT NULL,
              idempotency_key CHAR(36) NOT NULL,
              status ENUM('new','contacted','qualified','closed') NOT NULL DEFAULT 'new',
              full_name VARCHAR(120) NOT NULL,
              email VARCHAR(254) NOT NULL,
              company_name VARCHAR(160) NULL,
              website VARCHAR(300) NULL,
              phone VARCHAR(40) NULL,
              country VARCHAR(80) NULL,
              preferred_contact VARCHAR(20) NULL,
              services JSON NOT NULL,
              project_name VARCHAR(140) NULL,
              project_description TEXT NOT NULL,
              project_types JSON NOT NULL,
              goals JSON NOT NULL,
              budget_range VARCHAR(30) NULL,
              timeline VARCHAR(30) NULL,
              priority VARCHAR(30) NULL,
              source_page VARCHAR(200) NULL,
              source_cta VARCHAR(60) NULL,
              utm_source VARCHAR(100) NULL,
              utm_medium VARCHAR(100) NULL,
              utm_campaign VARCHAR(100) NULL,
              lead_score TINYINT UNSIGNED NOT NULL DEFAULT 0,
              score_breakdown JSON NOT NULL,
              spam_flags JSON NOT NULL,
              ip_hash CHAR(64) NULL,
              created_at DATETIME NOT NULL,
              updated_at DATETIME NOT NULL,
              UNIQUE KEY uq_inquiries_reference (reference),
              UNIQUE KEY uq_inquiries_idempotency (idempotency_key),
              KEY idx_inquiries_created (created_at),
              KEY idx_inquiries_status (status),
              KEY idx_inquiries_email (email)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
            "CREATE TABLE IF NOT EXISTS inquiry_notifications (
              id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
              inquiry_id BIGINT UNSIGNED NOT NULL,
              kind ENUM('internal','confirmation') NOT NULL,
              recipient VARCHAR(254) NOT NULL,
              status ENUM('pending','sent','failed') NOT NULL DEFAULT 'pending',
              attempts TINYINT UNSIGNED NOT NULL DEFAULT 0,
              last_error VARCHAR(500) NULL,
              created_at DATETIME NOT NULL,
              updated_at DATETIME NOT NULL,
              sent_at DATETIME NULL,
              KEY idx_notifications_status (status, attempts),
              CONSTRAINT fk_notifications_inquiry FOREIGN KEY (inquiry_id)
                REFERENCES project_inquiries (id) ON DELETE CASCADE
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
            "CREATE TABLE IF NOT EXISTS inquiry_attempts (
              id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
              ip_hash CHAR(64) NOT NULL,
              created_at DATETIME NOT NULL,
              KEY idx_attempts_ip_time (ip_hash, created_at)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
        ];
    }

    /** @return string[] */
    private static function sqliteSchema(): array
    {
        return [
            "CREATE TABLE IF NOT EXISTS project_inquiries (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              reference TEXT NOT NULL UNIQUE,
              idempotency_key TEXT NOT NULL UNIQUE,
              status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','qualified','closed')),
              full_name TEXT NOT NULL,
              email TEXT NOT NULL,
              company_name TEXT NULL,
              website TEXT NULL,
              phone TEXT NULL,
              country TEXT NULL,
              preferred_contact TEXT NULL,
              services TEXT NOT NULL,
              project_name TEXT NULL,
              project_description TEXT NOT NULL,
              project_types TEXT NOT NULL,
              goals TEXT NOT NULL,
              budget_range TEXT NULL,
              timeline TEXT NULL,
              priority TEXT NULL,
              source_page TEXT NULL,
              source_cta TEXT NULL,
              utm_source TEXT NULL,
              utm_medium TEXT NULL,
              utm_campaign TEXT NULL,
              lead_score INTEGER NOT NULL DEFAULT 0,
              score_breakdown TEXT NOT NULL,
              spam_flags TEXT NOT NULL,
              ip_hash TEXT NULL,
              created_at TEXT NOT NULL,
              updated_at TEXT NOT NULL
            )",
            'CREATE INDEX IF NOT EXISTS idx_inquiries_created ON project_inquiries (created_at)',
            'CREATE INDEX IF NOT EXISTS idx_inquiries_status ON project_inquiries (status)',
            'CREATE INDEX IF NOT EXISTS idx_inquiries_email ON project_inquiries (email)',
            "CREATE TABLE IF NOT EXISTS inquiry_notifications (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              inquiry_id INTEGER NOT NULL REFERENCES project_inquiries (id) ON DELETE CASCADE,
              kind TEXT NOT NULL CHECK (kind IN ('internal','confirmation')),
              recipient TEXT NOT NULL,
              status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','sent','failed')),
              attempts INTEGER NOT NULL DEFAULT 0,
              last_error TEXT NULL,
              created_at TEXT NOT NULL,
              updated_at TEXT NOT NULL,
              sent_at TEXT NULL
            )",
            'CREATE INDEX IF NOT EXISTS idx_notifications_status ON inquiry_notifications (status, attempts)',
            "CREATE TABLE IF NOT EXISTS inquiry_attempts (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              ip_hash TEXT NOT NULL,
              created_at TEXT NOT NULL
            )",
            'CREATE INDEX IF NOT EXISTS idx_attempts_ip_time ON inquiry_attempts (ip_hash, created_at)',
        ];
    }
}
