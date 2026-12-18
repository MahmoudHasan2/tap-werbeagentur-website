<?php
/* Serves the dashboard's published changes plus the small script that applies them. */
header('Content-Type: application/javascript; charset=utf-8');
header('Cache-Control: no-store, must-revalidate');
header('X-Content-Type-Options: nosniff');
$f = __DIR__ . '/admin/data/site.json';
$data = is_file($f) ? json_decode((string) file_get_contents($f)) : null;
echo 'window.__CMS__=' . json_encode($data ?: new stdClass(), JSON_HEX_TAG | JSON_UNESCAPED_UNICODE) . ";\n";
readfile(__DIR__ . '/cms-runtime.js');
