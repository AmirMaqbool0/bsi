<?php
/**
 * BSi Innovation — project-inquiry backend configuration (EXAMPLE — no real credentials).
 *
 * Copy to a location OUTSIDE the public web root and fill in real values:
 *   - <parent of public_html>/bsi-inquiry-config.php   (found automatically), or
 *   - any path, referenced by the BSI_INQUIRY_CONFIG environment variable.
 * Never commit the real file. Values can also be read from environment variables, as shown.
 */
return [
    'site' => [
        'name' => 'BSi Innovation',
    ],

    'db' => [
        // 'mysql' (recommended in production) or 'sqlite'
        'driver' => getenv('BSI_DB_DRIVER') ?: 'mysql',
        'host' => getenv('BSI_DB_HOST') ?: 'localhost',
        'port' => (int) (getenv('BSI_DB_PORT') ?: 3306),
        'name' => getenv('BSI_DB_NAME') ?: '',          // e.g. bsi_leads
        'user' => getenv('BSI_DB_USER') ?: '',          // a user limited to this database
        'pass' => getenv('BSI_DB_PASS') ?: '',
        // SQLite only: an absolute path outside the web root, in a directory PHP can write to.
        'sqlite_path' => getenv('BSI_DB_SQLITE_PATH') ?: '',
        // true = create tables automatically on first request. Otherwise run: php cli.php migrate
        'auto_migrate' => false,
    ],

    'mail' => [
        // 'smtp' (recommended), 'mail' (PHP mail(), only with a working local MTA) or 'none'
        'transport' => getenv('BSI_MAIL_TRANSPORT') ?: 'none',
        'from_email' => getenv('BSI_MAIL_FROM') ?: '',         // a sender address on your domain
        'from_name' => 'BSi Innovation',
        // Where new-lead notifications go. Use your verified lead inbox (one or more).
        'internal_to' => array_filter(array_map('trim', explode(',', getenv('BSI_MAIL_INTERNAL_TO') ?: ''))),
        // Send the visitor a short "we've received your inquiry" email.
        'send_confirmation' => false,
        // Optional Reply-To for confirmation emails (e.g. your public inbox).
        'reply_to' => getenv('BSI_MAIL_REPLY_TO') ?: '',
        'smtp' => [
            'host' => getenv('BSI_SMTP_HOST') ?: '',
            'port' => (int) (getenv('BSI_SMTP_PORT') ?: 587),
            'encryption' => getenv('BSI_SMTP_ENCRYPTION') ?: 'tls', // tls (587) | ssl (465) | none
            'username' => getenv('BSI_SMTP_USER') ?: '',
            'password' => getenv('BSI_SMTP_PASS') ?: '',
            'timeout' => 15,
        ],
    ],

    'security' => [
        // Long random secret used to hash client IPs for rate limiting (never stored in plain text).
        'ip_salt' => getenv('BSI_IP_SALT') ?: '',
        'rate_limit' => [
            'max' => 5,              // submissions allowed per client...
            'window_seconds' => 600, // ...per 10 minutes
        ],
        // Extra origins allowed to call the endpoint cross-origin (same-origin always works).
        // Example for local development with `next dev`: ['http://localhost:3000']
        'allowed_origins' => [],
    ],
];
