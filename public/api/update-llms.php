<?php
/**
 * POST /api/update-llms — Live update llms.txt when an article is published or deleted in /admin.
 */
declare(strict_types=1);

header('Cache-Control: no-store, no-cache, must-revalidate');
header('Content-Type: application/json; charset=utf-8');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedHosts = ['bsinnovation.com', 'www.bsinnovation.com', 'localhost'];
if ($origin) {
    $host = parse_url($origin, PHP_URL_HOST);
    if (in_array($host, $allowedHosts, true) || ($host && str_ends_with($host, '.web.app'))) {
        header("Access-Control-Allow-Origin: $origin");
        header('Access-Control-Allow-Methods: POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Authorization');
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data) || empty($data['slug'])) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Missing slug']);
    exit;
}

$slug = trim((string)$data['slug']);
$title = trim((string)($data['title'] ?? ''));
$excerpt = trim((string)($data['excerpt'] ?? ''));
$action = (string)($data['action'] ?? 'publish');

$possiblePaths = [
    __DIR__ . '/../llms.txt',
    __DIR__ . '/../../llms.txt',
    dirname(__DIR__, 2) . '/llms.txt',
    $_SERVER['DOCUMENT_ROOT'] . '/llms.txt'
];

$filePath = null;
foreach ($possiblePaths as $path) {
    if (file_exists($path)) {
        $filePath = realpath($path);
        break;
    }
}

if (!$filePath) {
    $filePath = realpath(__DIR__ . '/..') ? realpath(__DIR__ . '/..') . '/llms.txt' : __DIR__ . '/../llms.txt';
}

$content = file_exists($filePath) ? file_get_contents($filePath) : '';
if (!$content) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'llms.txt not found']);
    exit;
}

$cleanTitle = str_replace(["\r", "\n", '[', ']'], [' ', ' ', '(', ')'], $title);
$cleanExcerpt = preg_replace('/\s+/', ' ', str_replace(["\r", "\n"], ' ', $excerpt));
$cleanSlug = preg_replace('/[^a-z0-9-]+/', '-', strtolower($slug));
$postUrl = "https://bsinnovation.com/blog/" . trim($cleanSlug, '-');

$newLine = "- [{$cleanTitle}]({$postUrl})";
if ($cleanExcerpt) {
    $newLine .= ": {$cleanExcerpt}";
}

$lines = explode("\n", str_replace("\r\n", "\n", $content));
$blogIndex = -1;
$nextSectionIndex = -1;
$existingLineIndex = -1;

for ($i = 0; $i < count($lines); $i++) {
    $line = trim($lines[$i]);
    if (preg_match('/^##\s+Blog\b/i', $line)) {
        $blogIndex = $i;
        continue;
    }
    if ($blogIndex !== -1 && $nextSectionIndex === -1 && preg_match('/^##\s+/', $line)) {
        $nextSectionIndex = $i;
    }
    if (strpos($line, "({$postUrl})") !== false || strpos($line, "/blog/{$cleanSlug})") !== false) {
        $existingLineIndex = $i;
    }
}

if ($action === 'delete') {
    if ($existingLineIndex !== -1) {
        array_splice($lines, $existingLineIndex, 1);
    }
} else {
    if ($existingLineIndex !== -1) {
        $lines[$existingLineIndex] = $newLine;
    } elseif ($blogIndex !== -1) {
        $insertAt = ($nextSectionIndex !== -1) ? $nextSectionIndex : count($lines);
        $lastBullet = $blogIndex;
        for ($j = $blogIndex + 1; $j < $insertAt; $j++) {
            if (str_starts_with(trim($lines[$j]), '- [')) {
                $lastBullet = $j;
            }
        }
        if ($lastBullet > $blogIndex) {
            array_splice($lines, $lastBullet + 1, 0, $newLine);
        } else {
            array_splice($lines, $blogIndex + 1, 0, ["", $newLine]);
        }
    } else {
        $lines[] = "";
        $lines[] = "## Blog";
        $lines[] = "";
        $lines[] = $newLine;
    }
}

$newContent = implode("\n", $lines);
file_put_contents($filePath, $newContent, LOCK_EX);

echo json_encode([
    'ok' => true,
    'message' => 'llms.txt updated',
    'line' => $newLine
]);

