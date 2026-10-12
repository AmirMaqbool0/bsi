<?php
/**
 * POST /api/project-inquiries — BSi Innovation project-inquiry endpoint.
 *
 * Order of operations: CORS/method checks → parse (size-limited) JSON → connect →
 * rate limit → validate → spam checks → persist (idempotent, transactional, with queued
 * notifications) → respond → deliver notifications after the response.
 *
 * Responses: 201 saved · 200 replayed/accepted · 400 bad request · 403 origin · 405 method ·
 * 422 validation · 429 rate limited · 503 temporarily unavailable. No internals are exposed.
 */
declare(strict_types=1);

define('BSI_INQUIRY', true);
require __DIR__ . '/inquiry/bootstrap.php';

$generic = 'We couldn\'t submit your inquiry just now. Your information is still here. Please try again.';

try {
    $config = Config::load();
} catch (Throwable $e) {
    error_log('[bsi-inquiry] configuration error: ' . $e->getMessage());
    Http::json(503, ['ok' => false, 'message' => $generic]);
    exit;
}

if (!Http::cors($config)) {
    Http::json(403, ['ok' => false, 'message' => 'Forbidden.']);
    exit;
}
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    header('Allow: POST, OPTIONS');
    Http::json(405, ['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}
if (stripos((string) ($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json') !== 0) {
    Http::json(400, ['ok' => false, 'message' => 'Invalid request.']);
    exit;
}

$input = Http::readJson();
if ($input === null) {
    Http::json(400, ['ok' => false, 'message' => 'Invalid request.']);
    exit;
}

try {
    $pdo = Db::connect($config);
    $limiter = new RateLimiter($pdo, $config);
    $ipHash = $limiter->ipHash();
    if (!$limiter->hit($ipHash)) {
        header('Retry-After: 600');
        Http::json(429, ['ok' => false, 'message' => 'Too many submissions from your connection. Please wait a few minutes and try again.']);
        exit;
    }

    [$data, $errors] = (new Validator())->validate($input);
    if (isset($errors['_request'])) {
        Http::json(400, ['ok' => false, 'message' => 'Invalid request.']);
        exit;
    }
    if ($errors !== []) {
        Http::json(422, ['ok' => false, 'message' => 'Please check the highlighted fields.', 'errors' => $errors]);
        exit;
    }

    // Spam heuristics. Obvious bots (filled honeypot / inhumanly fast) get a neutral
    // response and nothing is stored; softer signals are stored as flags for review.
    $honeypot = $input['companyFax'] ?? '';
    $elapsed = $input['elapsedMs'] ?? null;
    if ((is_string($honeypot) && $honeypot !== '') || (is_int($elapsed) && $elapsed < 2500)) {
        Http::json(200, ['ok' => true, 'reference' => null]);
        exit;
    }
    $flags = [];
    if (preg_match_all('#https?://#i', (string) $data['projectDescription']) > 3) {
        $flags[] = 'many-links';
    }

    $mailer = MailerFactory::make($config);
    $notifier = new Notifier($pdo, $config, $mailer);
    $result = (new InquiryService($pdo, $notifier))->store($data, $ipHash, $flags);

    Http::json($result['replayed'] ? 200 : 201, ['ok' => true, 'reference' => $result['reference']]);
} catch (Throwable $e) {
    error_log('[bsi-inquiry] submission failed: ' . get_class($e) . ': ' . Str::cut($e->getMessage(), 300));
    if (!headers_sent()) {
        Http::json(503, ['ok' => false, 'message' => $generic]);
    }
    exit;
}

// The visitor already has their confirmation; deliver the queued notifications now.
Http::finish();
try {
    if (!$result['replayed']) {
        $notifier->deliver($result['id']);
    }
} catch (Throwable $e) {
    error_log('[bsi-inquiry] notification delivery error for ' . $result['reference'] . ': ' . Str::cut($e->getMessage(), 300));
}
