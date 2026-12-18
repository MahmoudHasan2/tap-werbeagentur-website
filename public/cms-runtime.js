/* Applies the dashboard's changes on top of the built site. Also used live by the editor. */
(function () {
  "use strict";
  var w = window, d = document, root = d.documentElement;
  var ATTRS = ["alt", "placeholder", "data-text", "aria-label", "title"];
  var state = new WeakMap(), observer, queued = false;

  w.__cmsEdit = w.parent !== w && /[?&]cms-edit=1/.test(location.search);
  if (w.__cmsEdit) w.__CMS__ = (w.parent.__cmsDraft && w.parent.__cmsDraft()) || w.__CMS__;

  function path() { var p = location.pathname.replace(/index\.html$/, ""); return p.slice(-1) === "/" ? p : p + "/"; }
  function map(kind, scope) { var m = (w.__CMS__ || {})[kind] || {}; return Object.assign({}, m["*"], m[scope]); }
  /* one stable key per image: the site's photos by file name */
  w.__cmsImgKey = function (src) { return String(src || "").split("?")[0].split("/").pop(); };

  /* remembers the original of a value so a removed change can be undone */
  function swap(node, prop, read, write, pick) {
    var all = state.get(node);
    if (!all) state.set(node, (all = {}));
    var cur = read(), s = all[prop];
    if (!s || cur !== s.set) s = all[prop] = { orig: cur, set: cur };   /* React wrote a new value */
    var next = pick(s.orig);
    if (next === undefined || next === null) next = s.orig;
    if (next !== cur) write(next);
    s.set = read();
  }
  w.__cmsOriginal = function (node, prop) {
    var all = state.get(node);
    if (all && all[prop]) return all[prop].orig;
    return node.nodeType === 3 ? node.nodeValue : node.getAttribute(prop);
  };

  function css() {
    var c = w.__CMS__ || {}, out = "", t = c.theme || {};
    var vars = Object.keys(t.vars || {}).map(function (k) { return k + ":" + t.vars[k] + ";"; }).join("");
    if (vars) out += "html:root{" + vars + "}";
    if (t.scale && t.scale !== 100) out += "html{font-size:" + t.scale + "%}";
    if (t.font) out += "body,body *:not(svg):not(path){font-family:" + t.font + " !important}";
    if (t.headingColor) out += "main h1,main h2,main h3{color:" + t.headingColor + " !important}";
    var styles = c.styles || {};
    Object.keys(styles).forEach(function (scope) {
      var pre = scope === "*" ? "html" : 'html[data-cms-page="' + scope + '"]';
      Object.keys(styles[scope]).forEach(function (sel) {
        var rules = styles[scope][sel], body = Object.keys(rules).map(function (p) { return p + ":" + rules[p] + " !important;"; }).join("");
        if (body) out += pre + " " + sel + "{" + body + "}";
      });
    });
    return out + (c.css || "");
  }
  function writeCss() {
    var style = d.getElementById("cms-style");
    if (!style) { style = d.createElement("style"); style.id = "cms-style"; d.head.appendChild(style); }
    var rules = css();
    if (style.textContent !== rules) style.textContent = rules;
  }

  function apply() {
    queued = false;
    var p = path(), texts = map("texts", p), images = map("images", p), links = map("links", p);
    if (root.getAttribute("data-cms-page") !== p) root.setAttribute("data-cms-page", p);
    writeCss();

    var byText = function (orig) {
      var k = String(orig || "").trim();
      return Object.prototype.hasOwnProperty.call(texts, k) ? orig.replace(k, function () { return texts[k]; }) : orig;
    };
    var walker = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT), node;
    while ((node = walker.nextNode())) {
      var tag = node.parentNode.nodeName;
      if (tag === "SCRIPT" || tag === "STYLE" || (!node.nodeValue.trim() && !state.has(node))) continue;
      (function (n) {
        swap(n, "text", function () { return n.nodeValue; }, function (v) { n.nodeValue = v; }, byText);
      })(node);
    }
    d.body.querySelectorAll("[alt],[placeholder],[data-text],[aria-label],[title],img,a[href]").forEach(function (el) {
      var attr = function (a, pick) {
        if (el.hasAttribute(a)) swap(el, a, function () { return el.getAttribute(a); }, function (v) { el.setAttribute(a, v); }, pick);
      };
      ATTRS.forEach(function (a) { attr(a, byText); });
      if (el.nodeName === "IMG") attr("src", function (orig) { return images[w.__cmsImgKey(orig)]; });
      if (el.nodeName === "A") attr("href", function (orig) { return links[orig]; });
    });

    var meta = ((w.__CMS__ || {}).meta || {})[p] || {};
    if (meta.title && d.title !== meta.title) d.title = meta.title;
    var desc = d.querySelector('meta[name="description"]');
    if (meta.description && desc && desc.content !== meta.description) desc.content = meta.description;
    root.setAttribute("data-cms-shown", "");
  }
  function schedule() { if (!queued) { queued = true; queueMicrotask(apply); } }

  /* called by the app once React is ready (and after each page change), and by the editor */
  w.__cmsRefresh = function () {
    if (!w.__cmsReady) return;
    if (observer) return schedule();
    apply();
    observer = new MutationObserver(schedule);
    observer.observe(d.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS.concat(["src", "href"]) });
    observer.observe(d.head, { childList: true, subtree: true, characterData: true });
  };

  /* colours immediately; hide the page briefly only when texts or images were changed */
  root.setAttribute("data-cms-page", path());
  writeCss();
  var c = w.__CMS__ || {};
  if (Object.keys(c.texts || {}).length || Object.keys(c.images || {}).length) {
    var hide = d.createElement("style");
    hide.textContent = "html:not([data-cms-shown]) body{opacity:0}";
    d.head.appendChild(hide);
    setTimeout(function () { root.setAttribute("data-cms-shown", ""); }, 2500);
  }
})();
