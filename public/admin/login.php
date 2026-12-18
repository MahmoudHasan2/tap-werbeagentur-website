<?php
require __DIR__ . '/lib/auth.php';
header('Cache-Control: no-store');
$next = safe_next((string) ($_GET['next'] ?? '/admin/'));
if (logged_in()) { header("Location: $next"); exit; }
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (count(recent_failures()) >= 5) $error = 'محاولات كتيرة. جرّب بعد ربع ساعة.';
    elseif (attempt_login((string) ($_POST['password'] ?? ''))) { header("Location: $next"); exit; }
    else $error = 'كلمة السر غلط.';
}
?><!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>تسجيل الدخول · TAP</title><link rel="stylesheet" href="/admin/assets/admin.css"></head>
<body class="login"><form method="post" class="card">
<img src="/logo-footer.png" alt="TAP" class="login-logo">
<?php if ($error): ?><p class="err"><?= h($error) ?></p><?php endif ?>
<label>كلمة السر<input type="password" name="password" required autofocus autocomplete="current-password"></label>
<button class="btn primary">دخول</button>
<a href="/">رجوع للموقع</a>
</form></body></html>
