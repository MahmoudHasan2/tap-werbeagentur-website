<?php
require __DIR__ . '/lib/auth.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function out(array $d, int $code = 200): never { http_response_code($code); echo json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }

if (!logged_in()) out(['error' => 'انتهت الجلسة، سجّل دخول من جديد'], 401);
$action = (string) ($_GET['action'] ?? '');
if ($_SERVER['REQUEST_METHOD'] === 'POST' && !hash_equals(csrf_token(), (string) ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? ''))) out(['error' => 'CSRF'], 403);

$siteFile = DATA_DIR . '/site.json';
$history  = DATA_DIR . '/history';
$uploads  = SITE_ROOT . '/uploads';
$body = fn() => json_decode((string) file_get_contents('php://input'), true) ?: [];

function read_site(string $f): array {
    return is_file($f) ? (json_decode((string) file_get_contents($f), true) ?: []) : [];
}
function save_site(string $file, string $history, array $data): void {
    if (is_file($file)) {
        write_file($history . '/' . date('Ymd-His') . '-' . bin2hex(random_bytes(2)) . '.json', file_get_contents($file));
        $old = glob($history . '/*.json') ?: [];
        sort($old);
        foreach (array_slice($old, 0, max(0, count($old) - 40)) as $o) @unlink($o);
    }
    write_file($file, json_encode((object) $data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT));
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    switch ($action) {
        case 'load': out(['data' => (object) read_site($siteFile)]);
        case 'history':
            $l = array_map('basename', glob($history . '/*.json') ?: []);
            rsort($l);
            out(['items' => $l]);
        case 'images':
            $l = glob($uploads . '/*.{jpg,png,webp,gif}', GLOB_BRACE) ?: [];
            usort($l, fn($a, $b) => filemtime($b) <=> filemtime($a));
            out(['items' => array_map(fn($f) => '/uploads/' . basename($f), $l)]);
    }
    out(['error' => 'unknown action'], 404);
}

switch ($action) {
    case 'save':
        $d = $body()['data'] ?? null;
        if (!is_array($d)) out(['error' => 'بيانات غير صالحة'], 400);
        save_site($siteFile, $history, $d);
        out(['ok' => true]);
    case 'restore':
        $name = (string) ($body()['name'] ?? '');
        if (!preg_match('/^[0-9a-f\-]+\.json$/', $name) || !is_file("$history/$name")) out(['error' => 'النسخة غير موجودة'], 404);
        $d = read_site("$history/$name");
        save_site($siteFile, $history, $d);
        out(['ok' => true, 'data' => (object) $d]);
    case 'upload':
        $f = $_FILES['file'] ?? null;
        if (!$f || $f['error'] !== UPLOAD_ERR_OK) out(['error' => 'فشل الرفع (يمكن الملف أكبر من المسموح)'], 400);
        if ($f['size'] > 12 * 1024 * 1024) out(['error' => 'أكبر من 12MB'], 400);
        $types = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
        if (!isset($types[$mime]) || !getimagesize($f['tmp_name'])) out(['error' => 'مسموح صور فقط: JPG, PNG, WEBP, GIF'], 400);
        if (!is_dir($uploads)) mkdir($uploads, 0755, true);
        if (!is_file("$uploads/.htaccess")) file_put_contents("$uploads/.htaccess", "Options -Indexes -ExecCGI\n<FilesMatch \"\\.(php|phtml|phar|cgi|pl)$\">\n  Require all denied\n</FilesMatch>\n");
        $base = trim(preg_replace('/[^a-z0-9]+/i', '-', pathinfo($f['name'], PATHINFO_FILENAME)), '-');
        $name = substr($base ?: 'bild', 0, 40) . '-' . bin2hex(random_bytes(4)) . '.' . $types[$mime];
        if (!move_uploaded_file($f['tmp_name'], "$uploads/$name")) out(['error' => 'تعذّر الحفظ'], 500);
        out(['ok' => true, 'url' => "/uploads/$name"]);
    case 'delete-image':
        $name = basename((string) ($body()['url'] ?? ''));
        if (!preg_match('/^[A-Za-z0-9\-]+\.(jpg|png|webp|gif)$/', $name)) out(['error' => 'اسم غير صالح'], 400);
        @unlink("$uploads/$name");
        out(['ok' => true]);
    case 'password':
        $b = $body();
        if (!password_verify((string) ($b['current'] ?? ''), cms_hash())) out(['error' => 'كلمة السر الحالية غلط'], 400);
        if (strlen((string) ($b['next'] ?? '')) < 8) out(['error' => 'الجديدة لازم 8 أحرف على الأقل'], 400);
        cms_set_password((string) $b['next']);
        mark_logged_in();
        out(['ok' => true, 'csrf' => csrf_token()]);
}
out(['error' => 'unknown action'], 404);
