(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.from((c || document).querySelectorAll(s)); };
  var PAGES = [["/", "الرئيسية"], ["/corporate-design/", "Corporate Design"], ["/werbetechnik/", "Werbetechnik"], ["/digitaldruck/", "Digitaldruck"],
    ["/textildruck/", "Textildruck"], ["/kontakt/", "Kontakt"], ["/uber-uns/", "Über uns"], ["/impressum/", "Impressum"], ["/datenschutzerklarung/", "Datenschutz"]];
  var csrf = document.body.dataset.csrf;
  var state = {}, saved = "{}", undo = [], redo = [], selected = null, lastKey = "";
  var frame = $("#frame"), designFrame = $("#designFrame"), panel = $("#panel");
  window.__cmsDraft = function () { return state; };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
      else if (k in n && k !== "list") n[k] = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c !== null && c !== undefined) n.append(c); });
    return n;
  }
  function toast(t) { var n = $("#toast"); n.textContent = t; n.classList.add("show"); clearTimeout(n.t); n.t = setTimeout(function () { n.classList.remove("show"); }, 3000); }
  function api(action, opts) {
    opts = opts || {};
    var init = { headers: {} };
    if (opts.body !== undefined) {
      init.method = "POST";
      init.headers["X-CSRF-Token"] = csrf;
      init.body = opts.body instanceof FormData ? opts.body : JSON.stringify(opts.body);
    }
    return fetch("/admin/api.php?action=" + action, init).then(function (r) {
      return r.json().then(function (j) {
        if (r.status === 401) location.href = "/admin/login.php";
        if (!r.ok) throw new Error(j.error || r.status);
        return j;
      });
    }).catch(function (e) { toast(e.message); throw e; });
  }

  /* ---------- state ---------- */
  function refresh() {
    [frame, designFrame].forEach(function (f) {
      var w = f.contentWindow;
      if (w && w.__cmsRefresh) { w.__CMS__ = state; w.__cmsRefresh(); }
    });
  }
  function buttons() {
    $("#save").disabled = JSON.stringify(state) === saved;
    $("#undo").disabled = !undo.length;
    $("#redo").disabled = !redo.length;
  }
  /* key groups quick successive edits of one field into one undo step */
  function change(key, fn) {
    var before = JSON.stringify(state);
    fn();
    if (JSON.stringify(state) === before) return;
    if (key !== lastKey) { undo.push(before); if (undo.length > 100) undo.shift(); }
    lastKey = key; redo = [];
    buttons(); refresh();
  }
  function travel(from, to) {
    if (!from.length) return;
    to.push(JSON.stringify(state)); state = JSON.parse(from.pop()); lastKey = "";
    buttons(); refresh(); showPanel(); buildDesign(); buildSeo(); $("#customCss").value = state.css || "";
  }
  /* set or delete state[a][b]..; empty values remove the entry */
  function put(path, value) {
    var o = state, stack = [];
    for (var i = 0; i < path.length - 1; i++) { stack.push([o, path[i]]); o = o[path[i]] = o[path[i]] || {}; }
    var last = path[path.length - 1];
    if (value === "" || value === null || value === undefined) delete o[last]; else o[last] = value;
    for (var j = stack.length - 1; j >= 0; j--) if (!Object.keys(stack[j][0][stack[j][1]]).length) delete stack[j][0][stack[j][1]];
  }
  function get(path) { return path.reduce(function (o, k) { return o && o[k]; }, state); }

  /* ---------- visual editor ---------- */
  function page() { var p = frame.contentWindow.location.pathname; return p.slice(-1) === "/" ? p : p + "/"; }
  function scopeOf(node) { var e = node.nodeType === 1 ? node : node.parentElement; return e.closest("header,footer") ? "*" : page(); }
  /* a path to the element that survives a reload */
  function selector(e) {
    var parts = [];
    while (e && e.nodeName !== "BODY") {
      var tag = e.nodeName.toLowerCase();
      if (tag === "main" || (e.parentElement.nodeName === "BODY" && (tag === "header" || tag === "footer"))) return [tag].concat(parts).join(">");
      var i = 1, s = e;
      while ((s = s.previousElementSibling)) if (s.nodeName === e.nodeName) i++;
      parts.unshift(tag + ":nth-of-type(" + i + ")");
      e = e.parentElement;
    }
    return "body>" + parts.join(">");
  }

  function hook() {
    var d = frame.contentDocument;
    selected = null; showPanel();
    var st = d.createElement("style");
    st.textContent = "[data-cms-hover]{outline:2px dashed #00a3e0 !important;outline-offset:-2px;cursor:pointer !important}[data-cms-sel]{outline:3px solid #e6007e !important;outline-offset:-3px}";
    d.head.appendChild(st);
    var browsing = function () { return $("#browse").checked; };
    d.addEventListener("mouseover", function (e) { if (!browsing()) e.target.setAttribute("data-cms-hover", ""); }, true);
    d.addEventListener("mouseout", function (e) { e.target.removeAttribute("data-cms-hover"); }, true);
    d.addEventListener("submit", function (e) { e.preventDefault(); }, true);
    d.addEventListener("click", function (e) {
      if (browsing()) return;
      e.preventDefault(); e.stopPropagation();
      var t = e.target.closest("svg") || e.target;
      /* a picture lying under an overlay is still the thing the user means */
      if (!t.matches("img") && !ownText(t).length) {
        var under = d.elementsFromPoint(e.clientX, e.clientY).find(function (n) { return n.matches("img"); });
        if (under) t = under;
      }
      select(t);
    }, true);
  }
  function ownText(e) { return Array.from(e.childNodes).filter(function (n) { return n.nodeType === 3 && n.nodeValue.trim(); }); }
  function select(e) {
    var d = frame.contentDocument;
    $$("[data-cms-sel]", d).forEach(function (n) { n.removeAttribute("data-cms-sel"); });
    e.removeAttribute("data-cms-hover");
    e.setAttribute("data-cms-sel", "");
    selected = e; lastKey = ""; showPanel();
  }

  function textField(label, path, orig, key) {
    var t = el("textarea", { rows: Math.min(8, Math.max(2, Math.ceil(orig.length / 38))), dir: "auto", value: get(path) !== undefined ? get(path) : orig });
    t.addEventListener("input", function () { change(key, function () { put(path, t.value === orig ? null : t.value); }); });
    return el("label", {}, [label, t]);
  }
  function styleRow(label, prop, type, extra) {
    var sel = selector(selected), path = ["styles", scopeOf(selected), sel, prop];
    var cur = get(path) || "";
    var set = function (v) { change(sel + prop, function () { put(path, v); }); };
    var clear = el("button", { type: "button", className: "btn small", textContent: "×", title: "رجوع للأصل", onclick: function () { set(""); showPanel(); } });
    var input;
    if (type === "color") {
      input = el("input", { type: "color", value: cur || toHex(frame.contentWindow.getComputedStyle(selected)[prop === "color" ? "color" : "backgroundColor"]) });
      input.addEventListener("input", function () { set(input.value); });
    } else if (type === "size") {
      var now = parseFloat(cur || frame.contentWindow.getComputedStyle(selected).fontSize);
      input = el("input", { type: "number", min: 8, max: 200, value: Math.round(now) });
      input.addEventListener("input", function () { set(input.value >= 8 ? input.value + "px" : ""); });
    } else {
      input = el("select", {}, extra.map(function (o) { return el("option", { value: o[0], textContent: o[1] }); }));
      input.value = cur;
      input.addEventListener("change", function () { set(input.value); });
    }
    return el("div", { className: "row" }, [el("span", { textContent: label }), input, clear]);
  }
  /* any CSS colour (also lab()/oklab() from Tailwind) to #rrggbb, through a canvas */
  function toHex(c) {
    var x = document.createElement("canvas").getContext("2d");
    x.fillStyle = c; x.fillRect(0, 0, 1, 1);
    return "#" + Array.from(x.getImageData(0, 0, 1, 1).data).slice(0, 3).map(function (n) { return n.toString(16).padStart(2, "0"); }).join("");
  }
  var FONTS = [["", "الأصلي"], ["Arial, sans-serif", "Arial"], ["'Segoe UI', sans-serif", "Segoe UI"], ["Verdana, sans-serif", "Verdana"], ["'Trebuchet MS', sans-serif", "Trebuchet"], ["Georgia, serif", "Georgia"], ["'Times New Roman', serif", "Times"], ["Impact, sans-serif", "Impact"], ["'Courier New', monospace", "Courier"]];

  function showPanel() {
    panel.textContent = "";
    if (!selected || !selected.isConnected) {
      panel.append(el("h2", { textContent: "تعديل مباشر" }),
        el("p", { className: "hint", textContent: "اضغط على أي نص أو صورة أو زر أو قسم بالصفحة لتعدّلو. لتنتقل بين الصفحات من جوّا المعاينة فعّل «وضع التصفح». ولما تخلص اضغط «نشر التعديلات»." }),
        el("p", { className: "hint", textContent: "ملاحظة: إذا نفس الجملة مكررة بنفس الصفحة، بتتغيّر بكل أماكنها. اللي بالهيدر والفوتر بيتغيّر بكل الصفحات." }));
      return;
    }
    var w = frame.contentWindow, e = selected;
    var chain = [], p = e;
    while (p && p.nodeName !== "BODY" && chain.length < 6) { chain.unshift(p); p = p.parentElement; }
    panel.append(el("div", { className: "crumbs" }, chain.map(function (n) {
      return el("button", { textContent: n.nodeName.toLowerCase(), className: n === e ? "on" : "", onclick: function () { select(n); } });
    })));

    /* texts of this element and everything inside it */
    var walker = frame.contentDocument.createTreeWalker(e, 4), n, count = 0, seen = {};
    while ((n = walker.nextNode()) && count < 25) {
      if (/^(STYLE|SCRIPT)$/.test(n.parentNode.nodeName)) continue;
      var orig = String(w.__cmsOriginal(n, "text")).trim();
      if (!orig || seen[orig]) continue;
      seen[orig] = 1;
      if (!count++) panel.append(el("h3", { textContent: "النص" }));
      panel.append(textField("", ["texts", scopeOf(n), orig], orig, "t" + orig));
    }
    ["data-text", "placeholder", "alt"].forEach(function (a) {
      if (!e.hasAttribute(a)) return;
      var orig = String(w.__cmsOriginal(e, a)).trim();
      if (!orig || seen[orig]) return;
      seen[orig] = 1;
      panel.append(textField(a === "alt" ? "وصف الصورة" : a === "placeholder" ? "النص المساعد" : "العنوان", ["texts", scopeOf(e), orig], orig, a + orig));
    });

    if (e.nodeName === "IMG") {
      var key = w.__cmsImgKey(w.__cmsOriginal(e, "src")), path = ["images", scopeOf(e), key];
      panel.append(el("h3", { textContent: "الصورة" }), el("img", { src: e.src, className: "preview" }),
        el("div", { className: "row" }, [
          el("button", { className: "btn primary", textContent: "تبديل الصورة", onclick: function () {
            pick(function (url) { change("img" + key + url, function () { put(path, url); }); setTimeout(showPanel, 50); });
          } }),
          el("button", { className: "btn", textContent: "الأصلية", disabled: !get(path), onclick: function () { change("imgr" + key, function () { put(path, null); }); setTimeout(showPanel, 50); } })
        ]));
      panel.append(styleRow("قص الصورة", "object-fit", "select", [["", "الأصلي"], ["cover", "تعبئة"], ["contain", "كاملة"]]),
        styleRow("مركز القص", "object-position", "select", [["", "الأصلي"], ["center", "الوسط"], ["top", "فوق"], ["bottom", "تحت"], ["left", "يسار"], ["right", "يمين"]]));
    }

    var a = e.closest("a[href]");
    if (a) {
      var href = w.__cmsOriginal(a, "href"), lp = ["links", scopeOf(a), href];
      var input = el("input", { type: "text", dir: "ltr", value: get(lp) || href });
      input.addEventListener("input", function () {
        var v = input.value.trim();
        if (/^\s*(javascript|data|vbscript):/i.test(v)) return toast("رابط غير مسموح");
        change("l" + href, function () { put(lp, v === href ? null : v); });
      });
      panel.append(el("h3", { textContent: "الرابط" }), el("label", {}, [input]));
    }

    panel.append(el("h3", { textContent: "الشكل" }),
      styleRow("لون الخط", "color", "color"),
      styleRow("حجم الخط", "font-size", "size"),
      styleRow("نوع الخط", "font-family", "select", FONTS),
      styleRow("سماكة الخط", "font-weight", "select", [["", "الأصلي"], ["300", "رفيع"], ["400", "عادي"], ["600", "نص عريض"], ["700", "عريض"], ["900", "عريض جداً"]]),
      styleRow("المحاذاة", "text-align", "select", [["", "الأصلي"], ["left", "يسار"], ["center", "وسط"], ["right", "يمين"]]),
      styleRow("لون الخلفية", "background-color", "color"),
      styleRow("هامش فوق وتحت", "padding-block", "select", [["", "الأصلي"], ["0px", "بدون"], ["1rem", "صغير"], ["3rem", "وسط"], ["6rem", "كبير"], ["9rem", "كبير جداً"]]),
      styleRow("تدوير الزوايا", "border-radius", "select", [["", "الأصلي"], ["0px", "حادة"], ["8px", "خفيف"], ["20px", "دائري"], ["999px", "دائري كامل"]]),
      styleRow("الإظهار", "display", "select", [["", "ظاهر"], ["none", "مخفي"]]));
  }

  /* ---------- images ---------- */
  var onPick = null;
  function upload(files) {
    return Array.from(files).reduce(function (chain, f) {
      return chain.then(function () { var fd = new FormData(); fd.append("file", f); return api("upload", { body: fd }); });
    }, Promise.resolve());
  }
  function library(target, choose) {
    api("images").then(function (r) {
      target.textContent = "";
      if (!r.items.length) target.append(el("p", { className: "hint", textContent: "ما في صور مرفوعة بعد." }));
      r.items.forEach(function (url) {
        var kids = [el("img", { src: url, loading: "lazy", onclick: function () { if (choose) choose(url); } })];
        if (!choose) kids.push(el("button", { textContent: "حذف", onclick: function () {
          if (!confirm("حذف الصورة؟ إذا مستعملة بالموقع بتختفي.")) return;
          api("delete-image", { body: { url: url } }).then(function () { library(target); });
        } }));
        target.append(el("div", { className: "thumb" }, kids));
      });
    });
  }
  function pick(cb) {
    var dlg = $("#picker");
    onPick = function (url) { dlg.close(); cb(url); };
    library($("#pickGrid"), onPick);
    dlg.showModal();
  }
  $("#pickUpload").addEventListener("change", function (e) { var i = e.target; upload(i.files).then(function () { i.value = ""; library($("#pickGrid"), onPick); }); });
  $("#pickClose").addEventListener("click", function () { $("#picker").close(); });
  $("#upload").addEventListener("change", function (e) { var i = e.target; upload(i.files).then(function () { i.value = ""; toast("انرفعت"); library($("#library")); }); });

  /* ---------- global design ---------- */
  var COLORS = [["--magenta", "اللون الأساسي", "#e6007e"], ["--magenta-deep", "الأساسي الغامق", "#b80065"], ["--ink", "اللون الغامق (هيدر ونص)", "#10110d"],
    ["--ink-soft", "لون النص الثانوي", "#55564f"], ["--paper", "خلفية الموقع", "#ffffff"], ["--tint", "خلفية فاتحة", "#f5f5f2"], ["--cyan", "السماوي", "#00a3e0"], ["--yellow", "الأصفر", "#ffe500"]];
  function buildDesign() {
    var box = $("#design"); box.textContent = "";
    box.append(el("h2", { textContent: "ألوان الموقع كلو" }));
    var colorRow = function (label, path, def) {
      var i = el("input", { type: "color", value: get(path) || def });
      i.addEventListener("input", function () { change(path.join(), function () { put(path, i.value); }); });
      return el("div", { className: "row" }, [el("span", { textContent: label }), i,
        el("button", { className: "btn small", textContent: "الأصلي", onclick: function () { change("c" + path.join(), function () { put(path, null); }); buildDesign(); } })]);
    };
    COLORS.forEach(function (c) { box.append(colorRow(c[1], ["theme", "vars", c[0]], c[2])); });
    box.append(colorRow("لون كل العناوين", ["theme", "headingColor"], "#10110d"), el("h2", { textContent: "الخط" }));
    var font = el("select", {}, FONTS.map(function (o) { return el("option", { value: o[0], textContent: o[1] }); }));
    font.value = get(["theme", "font"]) || "";
    font.addEventListener("change", function () { change("font", function () { put(["theme", "font"], font.value); }); });
    var out = el("b", { textContent: (get(["theme", "scale"]) || 100) + "%" });
    var scale = el("input", { type: "range", min: 80, max: 130, step: 5, value: get(["theme", "scale"]) || 100 });
    scale.addEventListener("input", function () { out.textContent = scale.value + "%"; change("scale", function () { put(["theme", "scale"], +scale.value === 100 ? null : +scale.value); }); });
    box.append(el("div", { className: "row" }, [el("span", { textContent: "نوع الخط" }), font]),
      el("div", { className: "row" }, [el("span", { textContent: "حجم كل الخطوط" }), scale, out]),
      el("p", { className: "hint", textContent: "لتغيير عنصر واحد بس، استعمل «تعديل الصفحات». لا تنسَ «نشر التعديلات»." }));
  }

  /* ---------- titles ---------- */
  function buildSeo() {
    var box = $("#seo"); box.textContent = "";
    box.append(el("h2", { textContent: "عنوان ووصف كل صفحة" }), el("p", { className: "hint", textContent: "هاد اللي بيبين بتبويب المتصفح وبنتائج Google. اتركو فاضي ليضل الأصلي." }));
    PAGES.forEach(function (p) {
      var field = function (name, label, rows) {
        var t = el("textarea", { rows: rows, dir: "auto", value: get(["meta", p[0], name]) || "" });
        t.addEventListener("input", function () { change(p[0] + name, function () { put(["meta", p[0], name], t.value.trim() ? t.value : null); }); });
        return el("label", {}, [label, t]);
      };
      box.append(el("h3", { textContent: p[1] }), field("title", "العنوان", 1), field("description", "الوصف", 2));
    });
  }

  /* ---------- history ---------- */
  function buildHistory() {
    api("history").then(function (r) {
      var box = $("#history"); box.textContent = "";
      if (!r.items.length) box.append(el("p", { className: "hint", textContent: "ما في نسخ بعد." }));
      r.items.forEach(function (name) {
        var m = name.match(/^(\d{4})(\d\d)(\d\d)-(\d\d)(\d\d)(\d\d)/);
        box.append(el("div", { className: "row" }, [
          el("span", { className: "grow", textContent: m ? m[1] + "-" + m[2] + "-" + m[3] + "  " + m[4] + ":" + m[5] : name, dir: "ltr" }),
          el("button", { className: "btn small", textContent: "استرجاع", onclick: function () {
            if (!confirm("ترجيع الموقع لهالنسخة؟")) return;
            api("restore", { body: { name: name } }).then(function (res) {
              state = res.data && !Array.isArray(res.data) ? res.data : {}; saved = JSON.stringify(state); undo = []; redo = [];
              buttons(); refresh(); buildDesign(); buildSeo(); buildHistory(); toast("تم الاسترجاع");
            });
          } })
        ]));
      });
    });
  }

  /* ---------- shell ---------- */
  function showBar(tab) { $(".bar").style.display = tab === "taplink" || tab === "images" ? "none" : ""; }
  $("#tabs").addEventListener("click", function (e) {
    var tab = e.target.dataset.tab; if (!tab) return;
    $$("#tabs button").forEach(function (b) { b.classList.toggle("on", b.dataset.tab === tab); });
    $$(".view").forEach(function (v) { v.classList.toggle("on", v.dataset.view === tab); });
    showBar(tab);
    if (tab === "design") { buildDesign(); if (!designFrame.getAttribute("src")) designFrame.src = "/?cms-edit=1"; else refresh(); }
    if (tab === "seo") buildSeo();
    if (tab === "images") library($("#library"));
    if (tab === "backup") buildHistory();
    if (tab === "taplink") $("#tapFrame").src = "/tap-link/";
    if (tab === "edit") refresh();
  });
  PAGES.forEach(function (p) { $("#page").append(el("option", { value: p[0], textContent: p[1] })); });
  $("#page").addEventListener("change", function () { frame.src = this.value + "?cms-edit=1"; });
  function syncPage() { if (PAGES.some(function (p) { return p[0] === page(); })) $("#page").value = page(); }
  frame.addEventListener("load", function () {
    hook(); refresh(); syncPage();
    /* client-side navigation inside the preview does not fire "load" */
    var w = frame.contentWindow, last = w.location.pathname;
    clearInterval(frame.t);
    frame.t = setInterval(function () {
      if (w.location.pathname !== last) { last = w.location.pathname; selected = null; showPanel(); syncPage(); }
    }, 300);
  });
  $("#device").addEventListener("click", function (e) {
    if (!e.target.dataset.w) return;
    $$("#device button").forEach(function (b) { b.classList.toggle("on", b === e.target); });
    deviceWidth = e.target.dataset.w; fit();
  });
  /* "computer" always renders at desktop width and is scaled down to the space there is */
  var deviceWidth = "100%";
  function fit() {
    var stage = frame.parentElement, desktop = deviceWidth === "100%", k = desktop ? Math.min(1, stage.clientWidth / 1440) : 1;
    if (!stage.clientWidth) return;
    frame.style.width = desktop ? (k < 1 ? "1440px" : "100%") : deviceWidth;
    frame.style.height = (100 / k) + "%";
    frame.style.transform = k < 1 ? "scale(" + k + ")" : "";
  }
  new ResizeObserver(fit).observe(frame.parentElement);
  $("#undo").addEventListener("click", function () { travel(undo, redo); });
  $("#redo").addEventListener("click", function () { travel(redo, undo); });
  function save() {
    if ($("#save").disabled) return;
    api("save", { body: { data: state } }).then(function () { saved = JSON.stringify(state); lastKey = ""; buttons(); toast("انتشرت التعديلات على الموقع"); });
  }
  $("#save").addEventListener("click", save);
  document.addEventListener("keydown", function (e) { if ((e.ctrlKey || e.metaKey) && e.key === "s") { e.preventDefault(); save(); } });
  window.addEventListener("beforeunload", function (e) { if (!$("#save").disabled) e.preventDefault(); });
  $("#customCss").addEventListener("input", function () { var v = this.value; change("css", function () { put(["css"], v); }); });
  $("#reset").addEventListener("click", function () {
    if (!confirm("مسح كل التعديلات؟")) return;
    change("reset" + Date.now(), function () { state = {}; });
    $("#customCss").value = ""; toast("اضغط «نشر التعديلات» ليتطبق");
  });
  $("#pwForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    api("password", { body: { current: f.elements.current.value, next: f.elements.next.value } }).then(function (r) { csrf = r.csrf; f.reset(); toast("تغيّرت كلمة السر"); });
  });

  api("load").then(function (r) {
    state = r.data && !Array.isArray(r.data) ? r.data : {};
    saved = JSON.stringify(state);
    $("#customCss").value = state.css || "";
    buttons();
    frame.src = "/?cms-edit=1";
  });
})();
