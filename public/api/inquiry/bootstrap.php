<?php
/**
 * Project-inquiry backend bootstrap.
 *
 * Loaded only by public/api/project-inquiries.php or by the CLI scripts in this folder.
 * Configuration lives OUTSIDE the web root (see server/inquiry-config.example.php):
 *   1. the path in the BSI_INQUIRY_CONFIG environment variable, or
 *   2. <parent of document root>/bsi-inquiry-config.php
 */
declare(strict_types=1);

if (!defined('BSI_INQUIRY')) {
    http_response_code(404);
    exit;
}

require __DIR__ . '/Str.php';
require __DIR__ . '/Config.php';
require __DIR__ . '/Db.php';
require __DIR__ . '/Validator.php';
require __DIR__ . '/LeadScore.php';
require __DIR__ . '/RateLimiter.php';
require __DIR__ . '/Mailer.php';
require __DIR__ . '/Notifier.php';
require __DIR__ . '/Http.php';
require __DIR__ . '/InquiryService.php';
