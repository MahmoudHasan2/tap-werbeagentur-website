<?php
require __DIR__ . '/lib/auth.php';
session_boot();
$_SESSION = [];
session_destroy();
header('Location: /admin/login.php');
