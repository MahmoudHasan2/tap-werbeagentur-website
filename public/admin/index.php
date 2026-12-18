<?php
require __DIR__ . '/lib/auth.php';
require_login('/admin/');
?><!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>لوحة التحكم · TAP</title>
<link rel="stylesheet" href="/admin/assets/admin.css">
</head>
<body data-csrf="<?= h(csrf_token()) ?>">
<aside class="side">
  <img src="/logo-footer.png" alt="TAP" class="side-logo">
  <nav id="tabs">
    <button data-tab="edit" class="on">تعديل الصفحات</button>
    <button data-tab="design">الألوان والخطوط</button>
    <button data-tab="seo">عناوين Google</button>
    <button data-tab="images">مكتبة الصور</button>
    <button data-tab="taplink">إدارة Tap-Link</button>
    <button data-tab="backup">النسخ السابقة</button>
    <button data-tab="settings">الإعدادات</button>
  </nav>
  <div class="side-foot"><a href="/" target="_blank">فتح الموقع</a><a href="/admin/logout.php">خروج</a></div>
</aside>
<main class="content">
  <header class="bar">
    <select id="page" aria-label="الصفحة"></select>
    <div class="seg" id="device">
      <button data-w="100%" class="on">كمبيوتر</button><button data-w="820px">تابلت</button><button data-w="390px">موبايل</button>
    </div>
    <label class="check"><input type="checkbox" id="browse"> وضع التصفح</label>
    <span class="grow"></span>
    <button class="btn" id="undo" disabled>تراجع</button>
    <button class="btn" id="redo" disabled>إعادة</button>
    <button class="btn primary" id="save" disabled>نشر التعديلات</button>
  </header>

  <section data-view="edit" class="view edit on">
    <div class="stage"><iframe id="frame" title="معاينة الصفحة"></iframe></div>
    <div class="panel" id="panel"></div>
  </section>

  <section data-view="design" class="view scroll"><div class="split"><div id="design" class="card"></div><div class="stage"><iframe id="designFrame" title="معاينة"></iframe></div></div></section>
  <section data-view="seo" class="view scroll"><div id="seo" class="card narrow"></div></section>
  <section data-view="images" class="view scroll">
    <div class="card"><h2>مكتبة الصور</h2><p class="hint">ارفع صور جديدة (JPG, PNG, WEBP, GIF حتى 12MB)، وبعدين استعملها من لوحة التعديل.</p>
    <input type="file" id="upload" accept="image/*" multiple><div id="library" class="grid"></div></div>
  </section>
  <section data-view="taplink" class="view"><iframe id="tapFrame" class="full" title="Tap-Link"></iframe></section>
  <section data-view="backup" class="view scroll"><div class="card narrow"><h2>النسخ السابقة</h2><p class="hint">كل نشر بيحتفظ بالنسخة اللي قبلو (آخر 40).</p><div id="history"></div></div></section>
  <section data-view="settings" class="view scroll">
    <div class="card narrow"><h2>تغيير كلمة السر</h2><p class="hint">نفس الكلمة للداشبورد ولصفحة Tap-Link.</p>
      <form id="pwForm"><label>الحالية<input type="password" name="current" required></label><label>الجديدة<input type="password" name="next" minlength="8" required></label><button class="btn primary">تغيير</button></form>
    </div>
    <div class="card narrow"><h2>CSS مخصص</h2><p class="hint">للتعديلات المتقدمة فقط.</p><textarea id="customCss" rows="10" dir="ltr"></textarea></div>
    <div class="card narrow"><h2>استرجاع الأصل</h2><p class="hint">بيمسح كل تعديلات الداشبورد ويرجّع الموقع متل ما كان (بعد ما تضغط «نشر»).</p><button class="btn danger" id="reset">مسح كل التعديلات</button></div>
  </section>
</main>
<dialog id="picker"><h2>اختر صورة</h2><input type="file" id="pickUpload" accept="image/*"><div id="pickGrid" class="grid"></div><button class="btn" id="pickClose">إغلاق</button></dialog>
<div id="toast" role="status"></div>
<script src="/admin/assets/admin.js"></script>
</body>
</html>
