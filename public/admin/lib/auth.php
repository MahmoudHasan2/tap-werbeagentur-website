<?php
/* Shared by the dashboard, its API and the Tap-Link panel: session, login, CSRF, data files. */
declare(strict_types=1);

define('DATA_DIR', __DIR__ . '/../data');   // never web-readable (.htaccess)
define('SITE_ROOT', dirname(__DIR__, 2));
/* Initial password (hashed). A new one set in the dashboard is stored in data/config.php. */
const DEFAULT_HASH = ''; // set your own: php -r "echo password_hash('...', PASSWORD_DEFAULT);"

function cms_hash(): string {
    $f = DATA_DIR . '/config.php';
    $c = is_file($f) ? (require $f) : [];
    return $c['password_hash'] ?? DEFAULT_HASH;
}
function cms_set_password(string $password): void {
    $f = DATA_DIR . '/config.php';
    write_file($f, "<?php\nreturn " . var_export(['password_hash' => password_hash($password, PASSWORD_DEFAULT)], true) . ";\n");
    if (function_exists('opcache_invalidate')) @opcache_invalidate($f, true);
}
function write_file(string $file, string $content): void {
    if (!is_dir(dirname($file))) mkdir(dirname($file), 0755, true);
    $tmp = $file . '.' . bin2hex(random_bytes(4)) . '.tmp';
    if (file_put_contents($tmp, $content) !== strlen($content) || !rename($tmp, $file)) {
        @unlink($tmp);
        throw new RuntimeException('write failed');
    }
}
function session_boot(): void {
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    session_name('tapcms');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
    session_start();
    if (isset($_SESSION['last']) && time() - $_SESSION['last'] > 8 * 3600) $_SESSION = [];
    $_SESSION['last'] = time();
}
function logged_in(): bool {
    session_boot();
    // a changed password ends every other session
    return ($_SESSION['uid'] ?? '') === substr(hash('sha256', cms_hash()), 0, 16);
}
function require_login(string $next = '/admin/'): void {
    header('Cache-Control: no-store');
    if (!logged_in()) { header('Location: /admin/login.php?next=' . rawurlencode($next)); exit; }
}
function mark_logged_in(): void {
    session_boot();
    session_regenerate_id(true);
    $_SESSION['uid'] = substr(hash('sha256', cms_hash()), 0, 16);
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
}
function csrf_token(): string {
    session_boot();
    return $_SESSION['csrf'] ??= bin2hex(random_bytes(32));
}
/* 5 wrong passwords per 15 minutes and IP */
function throttle_file(): string { return DATA_DIR . '/throttle/' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '?') . '.json'; }
function recent_failures(): array {
    $f = throttle_file();
    $d = is_file($f) ? (json_decode((string) file_get_contents($f), true) ?: []) : [];
    return array_values(array_filter($d, fn($t) => $t > time() - 900));
}
function attempt_login(string $password): bool {
    if (!password_verify($password, cms_hash())) {
        write_file(throttle_file(), json_encode([...recent_failures(), time()]));
        return false;
    }
    @unlink(throttle_file());
    mark_logged_in();
    return true;
}
/* only local paths - no open redirect */
function safe_next(string $n): string { return preg_match('#^/(?!/)[A-Za-z0-9/_.\-]*$#', $n) ? $n : '/admin/'; }
function h(?string $s): string { return htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8'); }

header('X-Frame-Options: SAMEORIGIN');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
