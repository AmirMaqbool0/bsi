<?php
/**
 * Operator CLI for the project-inquiry backend (refuses to run over HTTP).
 *
 *   php cli.php migrate   Create the tables (safe to re-run).
 *   php cli.php notify    Retry pending/failed notifications (run from cron, e.g. every 10 minutes).
 *   php cli.php status    Show notification counts by status.
 *
 * Uses the same configuration as the endpoint: set BSI_INQUIRY_CONFIG to the config path.
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
define('BSI_INQUIRY', true);
require __DIR__ . '/bootstrap.php';

$cmd = $argv[1] ?? '';
try {
    $config = Config::load();
    $pdo = Db::connect($config);
    switch ($cmd) {
        case 'migrate':
            Db::migrate($pdo);
            echo "Tables are ready.\n";
            break;
        case 'notify':
            $mailer = MailerFactory::make($config);
            if ($mailer === null) {
                echo "mail.transport is 'none' — nothing sent.\n";
                break;
            }
            [$sent, $failed] = (new Notifier($pdo, $config, $mailer))->deliver();
            echo "Sent: {$sent}, failed: {$failed}\n";
            break;
        case 'status':
            foreach ($pdo->query('SELECT status, COUNT(*) AS n FROM inquiry_notifications GROUP BY status') as $row) {
                echo str_pad((string) $row['status'], 10) . $row['n'] . "\n";
            }
            echo 'Inquiries: ' . (int) $pdo->query('SELECT COUNT(*) FROM project_inquiries')->fetchColumn() . "\n";
            break;
        default:
            fwrite(STDERR, "Usage: php cli.php migrate|notify|status\n");
            exit(2);
    }
} catch (Throwable $e) {
    fwrite(STDERR, 'Error: ' . $e->getMessage() . "\n");
    exit(1);
}
