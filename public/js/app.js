(function () {
  "use strict";
  // Sozlama va kontent alohida fayllardan keladi (js/config.js, js/content.js).
  // Shu sababli CSP da script-src 'self' yetarli: inline hash kerak emas.
  var CFG = window.OM_CONFIG || {};
  var DATA = window.OM_CONTENT || null;
  if (!DATA || !DATA.langs || !DATA.langs.uz) {
    var boot = document.getElementById("boot-error");
    if (boot) { boot.hidden = false; }
    return;
  }
  DATA.videos = DATA.videos || {};
  CFG.numbers = (CFG.numbers && CFG.numbers.length) ? CFG.numbers : ["1146", "112", "102", "103"];
  CFG.social = CFG.social || {};
  CFG.oneId = CFG.oneId || {};
  CFG.forms = CFG.forms || {};
  var LANGS = ["uz", "ru", "en"];
  var LANG_KEY = "om_lang";
  // Til tanlovi faqat foydalanuvchi o'zi tanlaganda saqlanadi; "Tezkor chiqish" uni o'chiradi.
  var lang = (function () {
    var saved = null;
    try { saved = window.localStorage.getItem(LANG_KEY); } catch (e) { saved = null; }
    if (saved && LANGS.indexOf(saved) >= 0) { return saved; }
    var n = ((navigator.language || "uz") + "").slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) >= 0 ? n : "uz";
  })();
  var currentRoute = "home";
  var previewsOn = false;       // YouTube preview rasmlari faqat foydalanuvchi so'raganda yuklanadi
  var oneIdMessage = "";
  var lastFocus = null;

  function L10() { return DATA.langs[lang]; }
  function P() { return L10().portal; }
  function t(key, vars) {
    var text = L10().ui[key];
    if (text === undefined) { text = key; }
    if (vars) { Object.keys(vars).forEach(function (k) { text = text.split("{" + k + "}").join(String(vars[k])); }); }
    return text;
  }
  // Xavfsiz DOM yaratuvchilar: matn FAQAT textContent orqali qo'yiladi (HTML qatori sifatida qo'yilmaydi)
  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (text !== undefined && text !== null) { e.textContent = text; }
    return e;
  }
  function add(parent) {
    for (var i = 1; i < arguments.length; i++) { if (arguments[i]) { parent.appendChild(arguments[i]); } }
    return parent;
  }
  function clear(node) { while (node.firstChild) { node.removeChild(node.firstChild); } }
  function digits(s) { return String(s).replace(/[^\d+]/g, ""); }
  function ext(a) { a.target = "_blank"; a.rel = "noopener noreferrer"; return a; }
  function setI(el, i) { if (el.style && el.style.setProperty) { el.style.setProperty("--i", String(i)); } return el; }
  function isHttps(u) { return typeof u === "string" && /^https:\/\//.test(u); }

  // ---------- ikonkalar ----------
  var NS = "http://www.w3.org/2000/svg";
  var ICONS = {
    legal: "M12 3v18M5 7h14M5 7l-3 7a3 3 0 006 0L5 7zM19 7l-3 7a3 3 0 006 0l-3-7zM8 21h8",
    psychology: "M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z",
    shelter: "M3 11l9-8 9 8v10H3zM9 21v-6h6v6",
    courses: "M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13",
    jobs: "M3 8h18v12H3zM9 8V5h6v3M3 13h18",
    housing: "M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h2M14 9h2M8 13h2M14 13h2",
    home: "M3 11l9-8 9 8v10h-6v-6H9v6H3z",
    grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    doc: "M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3",
    pin: "M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
    info: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v6M12 7.5v.01",
    arrow: "M5 12h14M13 6l6 6-6 6",
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
    lock: "M6 11h12v9H6zM8 11V8a4 4 0 018 0v3",
    broom: "M14 4l6-1-1 6-8 8-5-5 8-8zM6 14c-2 1-3 3-3 6 3 0 5-1 6-3",
    play: "M7 5l12 7-12 7z",
    copy: "M9 9h10v11H9zM5 15V5h10",
    telegram: "M22 3L2 11l7 2 2 7 4-5 5 4z",
    youtube: "M3 7a3 3 0 013-3h12a3 3 0 013 3v10a3 3 0 01-3 3H6a3 3 0 01-3-3zM10 9l5 3-5 3z",
    facebook: "M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z",
    instagram: "M4 4h16v16H4zM12 8a4 4 0 100 8 4 4 0 000-8zM17 7h.01",
    back: "M19 12H5M11 6l-6 6 6 6",
    heart: "M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z",
    chat: "M4 5h16v11H9l-5 4zM8 10h8"
  };
  var FILLED = { psychology: 1, shelter: 1, courses: 1, jobs: 1, housing: 1 };
  function svgEl(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }
  function icon(key, extraClass) {
    var svg = svgEl("svg", { viewBox: "0 0 24 24", "class": "i" + (extraClass ? " " + extraClass : ""), "aria-hidden": "true", focusable: "false" });
    svg.appendChild(svgEl("path", { d: ICONS[key] || "M12 3a9 9 0 100 18 9 9 0 000-18z" }));
    return svg;
  }
  function filledIcon(key) { return icon(key, FILLED[key] ? "fill" : ""); }
  function heartSvg() {
    var s = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" });
    s.appendChild(svgEl("path", { d: ICONS.heart }));
    return s;
  }
  function paint(svg, parts) {
    parts.forEach(function (p) { svg.appendChild(svgEl(p[0], p[1])); });
    return svg;
  }
  // Zaxira chizma: assets/hero.png yuklanmasa shu ko'rsatiladi.
  // Adolat tarozisi — sayt palitrasidagi ranglarda, har qanday o'lchamda aniq.
  function illustration() {
    var svg = svgEl("svg", { viewBox: "0 0 430 380", "class": "illus", "aria-hidden": "true", focusable: "false" });
    var P8 = "#4a1d96", P7 = "#5b2bbd", P5 = "#7c4dde", P3 = "#b9a2f2";
    function chain(x0, y0, x1, y1) {
      return ["path", { d: "M" + x0 + " " + y0 + "L" + x1 + " " + y1, fill: "none",
        stroke: P5, "stroke-width": "3", "stroke-linecap": "round", "stroke-dasharray": "5 4" }];
    }
    function pan(cx) {
      return [
        ["path", { d: "M" + (cx - 54) + " 250Q" + cx + " 286 " + (cx + 54) + " 250Z", fill: P7 }],
        ["ellipse", { cx: cx, cy: 250, rx: 54, ry: 11, fill: P5 }],
        ["ellipse", { cx: cx, cy: 248, rx: 44, ry: 7, fill: "#fff", opacity: ".22" }]
      ];
    }
    var parts = [
      // orqa fon: yurak konturi (brend belgisi)
      ["path", { d: "M215 352S40 242 40 130a92 92 0 0 1 175-40 92 92 0 0 1 175 40c0 112-175 222-175 222z",
        fill: "none", stroke: P3, "stroke-width": "16", "stroke-linejoin": "round", opacity: ".45" }],
      // tagligi
      ["ellipse", { cx: 215, cy: 350, rx: 62, ry: 10, fill: P8 }],
      ["path", { d: "M176 322h78l10 24H166Z", fill: P7 }],
      ["ellipse", { cx: 215, cy: 322, rx: 39, ry: 7, fill: P5 }],
      // ustun
      ["rect", { x: 208, y: 126, width: 14, height: 198, rx: 5, fill: P7 }],
      ["rect", { x: 212, y: 126, width: 4, height: 198, fill: "#fff", opacity: ".25" }],
      // ko'ndalang nur
      ["rect", { x: 100, y: 116, width: 230, height: 9, rx: 4.5, fill: P8 }],
      ["circle", { cx: 215, cy: 120, r: 13, fill: P8 }],
      ["circle", { cx: 215, cy: 120, r: 5, fill: P3 }],
      // uchidagi bezak
      ["path", { d: "M215 66c7 10 11 17 11 24 0 7-5 12-11 12s-11-5-11-12c0-7 4-14 11-24z", fill: P8 }],
      ["path", { d: "M186 104q29-12 58 0-29 8-58 0z", fill: P5 }],
      // ilgaklar
      ["circle", { cx: 108, cy: 120, r: 7, fill: P8 }],
      ["circle", { cx: 322, cy: 120, r: 7, fill: P8 }],
      // zanjirlar
      chain(108, 127, 62, 243), chain(108, 127, 154, 243), chain(108, 127, 108, 243),
      chain(322, 127, 276, 243), chain(322, 127, 368, 243), chain(322, 127, 322, 243)
    ];
    parts = parts.concat(pan(108)).concat(pan(322));
    return paint(svg, parts);
  }
  function skyline() {
    var svg = svgEl("svg", { viewBox: "0 0 360 130", "class": "skyline", "aria-hidden": "true", focusable: "false", preserveAspectRatio: "xMinYMax meet" });
    var f = { fill: "#c7b4f4" };
    function r(x, y, w, hh, o) { var a = { x: x, y: y, width: w, height: hh, fill: "#c7b4f4", opacity: o || 1 }; return ["rect", a]; }
    return paint(svg, [r(0, 60, 26, 70, 0.7), r(30, 34, 22, 96, 0.9), r(56, 74, 34, 56, 0.7), r(96, 50, 24, 80, 0.85),
      ["rect", { x: "142", y: "18", width: "5", height: "112", fill: "#b9a2f2" }], ["ellipse", { cx: "144.5", cy: "40", rx: "13", ry: "5", fill: "#b9a2f2" }],
      r(168, 56, 28, 74, 0.8), r(200, 84, 38, 46, 0.65), r(242, 40, 20, 90, 0.9), r(266, 70, 30, 60, 0.7), r(300, 52, 24, 78, 0.85), r(328, 88, 32, 42, 0.6)]);
  }
  function sparks() {
    var svg = svgEl("svg", { viewBox: "0 0 70 40", "class": "sparks", "aria-hidden": "true", focusable: "false" });
    return paint(svg, [["path", { d: "M10 30l8-14M30 24l6-18M52 28l12-12", fill: "none", stroke: "#4a1d96", "stroke-width": "4", "stroke-linecap": "round" }]]);
  }
  function wave() {
    var svg = svgEl("svg", { viewBox: "0 0 1440 40", "class": "wave", preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false" });
    return paint(svg, [["path", { d: "M0 40V18C180 -4 360 4 540 18C720 32 900 36 1080 22C1220 12 1340 6 1440 14V40Z", fill: "currentColor" }]]);
  }

  // ---------- toast, nusxalash, modal ----------
  var toastTimer = null;
  function toast(text) {
    var root = document.getElementById("toast-root");
    clear(root);
    var n = h("div", "", text); n.id = "toast";
    root.appendChild(n);
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function () { clear(root); }, 2400);
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = document.execCommand && document.execCommand("copy");
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) { return false; }
  }
  function copyText(text, shown) {
    function done() { toast(t("toast_copied", { v: shown || text })); }
    function fail() { toast(legacyCopy(text) ? t("toast_copied", { v: shown || text }) : t("toast_copy_fail")); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, fail); } else { fail(); }
  }
  function copyBtn(value, shown, dark) {
    var b = h("button", "copy" + (dark ? " dark" : "")); b.type = "button";
    b.setAttribute("aria-label", t("copy_aria", { v: shown || value }));
    b.appendChild(icon("copy"));
    b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); copyText(value, shown); });
    return b;
  }
  function callBtn(num, small) {
    var g = h("span", "callgroup");
    var a = h("a", "btn btn-primary" + (small ? " btn-sm" : ""));
    a.href = "tel:" + digits(num);
    var label = P().call_labels[num] ? P().call_labels[num] + ": " : "";
    add(a, icon("phone"), h("span", "", label + num));
    return add(g, a, copyBtn(digits(num), num, true));
  }

  var modalEl = null;
  function isModalOpen() { return !!modalEl; }
  function closeModal() {
    modalGuard = null;
    if (!modalEl) { return; }
    var root = document.getElementById("overlay-root");
    clear(root);
    modalEl = null;
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { /* e'tiborsiz */ } }
  }
  // Modal ichida to'ldirilgan forma bo'lsa, yopishdan oldin tasdiq so'raymiz.
  // Tasdiq paneli mavjud modal ichida ko'rsatiladi, shuning uchun kiritilgan
  // ma'lumot "Davom etaman" bosilganda joyida qoladi.
  var modalGuard = null;
  function requestCloseModal() {
    if (!modalEl) { return; }
    var g = modalGuard;
    if (typeof g !== "function" || !g()) { closeModal(); return; }
    var m = modalEl.querySelector(".modal");
    if (!m) { closeModal(); return; }
    var old = m.querySelector(".confirmbar");
    if (old) { var ob = old.querySelector("button.btn-red"); if (ob && ob.focus) { ob.focus(); } return; }
    var bar = h("div", "confirmbar");
    bar.setAttribute("role", "alertdialog");
    bar.appendChild(h("strong", "", t("discard_title")));
    bar.appendChild(h("p", "", t("discard_text")));
    var acts = h("div", "actions");
    var cancel = h("button", "btn btn-ghost", t("discard_cancel")); cancel.type = "button";
    cancel.addEventListener("click", function () {
      if (bar.parentNode) { bar.parentNode.removeChild(bar); }
      var first = m.querySelector("input:not([readonly]):not([type=hidden]),select,textarea");
      if (first && first.focus) { first.focus(); }
    });
    var okb = h("button", "btn btn-red", t("discard_ok")); okb.type = "button";
    okb.addEventListener("click", function () { modalGuard = null; closeModal(); });
    add(acts, cancel, okb);
    bar.appendChild(acts);
    m.appendChild(bar);
    if (bar.scrollIntoView) { try { bar.scrollIntoView({ block: "nearest" }); } catch (e) { /* e'tiborsiz */ } }
    if (okb.focus) { okb.focus(); }
  }
  function openModal(title, bodyNodes, actionNodes) {
    closeModal();
    lastFocus = document.activeElement;
    var root = document.getElementById("overlay-root");
    var ov = h("div", "overlay");
    var m = h("div", "modal"); m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    var hid = "modal-title"; var hh = h("h2", "", title); hh.id = hid; m.setAttribute("aria-labelledby", hid);
    m.appendChild(hh);
    bodyNodes.forEach(function (n) { m.appendChild(n); });
    var act = h("div", "actions");
    actionNodes.forEach(function (n) { act.appendChild(n); });
    m.appendChild(act);
    ov.appendChild(m);
    ov.addEventListener("click", function (e) { if (e.target === ov) { requestCloseModal(); } });
    m.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") { return; }
      // Maydonlar ham fokus halqasiga kiradi: aks holda klaviatura bilan
      // forma maydonlariga qaytib bo'lmaydi.
      var f = m.querySelectorAll('a[href],button:not([disabled]),'
        + 'input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]),'
        + 'select:not([disabled]),textarea:not([disabled]),[tabindex="0"]');
      if (!f.length) { return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    root.appendChild(ov);
    modalEl = ov;
    var focusTarget = m.querySelector("button.btn-primary, a.btn-primary, button");
    if (focusTarget && focusTarget.focus) { focusTarget.focus(); }
    return m;
  }
  function closeBtn() {
    var b = h("button", "btn btn-ghost", t("close")); b.type = "button";
    b.addEventListener("click", requestCloseModal);
    return b;
  }
  function contactModal() {
    var body = [h("p", "", t("contact_intro"))];
    CFG.numbers.forEach(function (n) {
      var row = h("div", "mrow");
      row.appendChild(callBtn(n));
      body.push(row);
    });
    if (CFG.mainPhone) {
      var r = h("div", "mrow");
      var a = h("a", "btn btn-ghost"); a.href = "tel:" + digits(CFG.mainPhone);
      add(a, icon("phone"), h("span", "", t("our_line") + ": " + CFG.mainPhone));
      add(r, a, copyBtn(digits(CFG.mainPhone), CFG.mainPhone, true));
      body.push(r);
    }
    body.push(h("h3", "", P().sources_title));
    P().sources.forEach(function (s) {
      var l = h("a", "src"); l.href = s.url; ext(l);
      add(l, h("b", "", s.title ? s.url.replace("https://", "") : ""), h("small", "", s.title));
      body.push(l);
    });
    openModal(t("contact_title"), body, [closeBtn()]);
  }
  // "Maxfiy murojaat" va Telegram tugmasi: bot sozlangan bo'lsa botga, aks holda tezkor aloqa oynasiga
  function privateAction(el, label) {
    if (CFG.botUrl) { el.href = CFG.botUrl; ext(el); }
    else {
      el.href = "#contact"; el.setAttribute("role", "button");
      el.addEventListener("click", function (e) { e.preventDefault(); contactModal(); });
    }
    return el;
  }

  // ---------- video ----------
  // Har bir video ID si DATA.videos reyestrida saqlanadi va youtube.com/oembed
  // orqali tekshirilgan. Reyestrda bo'lmagan yozuv qidiruv havolasiga aylanadi,
  // shuning uchun havola hech qachon "o'lik" bo'lmaydi.
  var VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
  function videoMeta(id) {
    var m = DATA.videos[id];
    if (!m || !VIDEO_ID.test(id)) { return null; }
    var tt = m.t || {};
    return { id: id, title: tt[lang] || tt.uz || id, chan: m.ch || "",
             official: !!m.official, vlang: m.vlang || "", query: "" };
  }
  function resolveVideo(ref) {
    if (!ref) { return null; }
    if (typeof ref === "string") {
      return videoMeta(ref) || { id: "", title: ref, query: ref, chan: "", official: false, vlang: "" };
    }
    if (typeof ref !== "object") { return null; }
    var base = ref.id ? videoMeta(ref.id) : null;
    if (base) {
      if (ref.title) { base.title = ref.title; }
      return base;
    }
    return { id: VIDEO_ID.test(ref.id || "") ? ref.id : "",
             title: ref.title || ref.query || "",
             query: ref.query || ref.title || "",
             chan: "", official: false, vlang: ref.vlang || "" };
  }
  function videoHref(v) {
    var r = resolveVideo(v);
    if (!r) { return "https://www.youtube.com"; }
    if (r.id) { return "https://www.youtube.com/watch?v=" + r.id; }
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(r.query || r.title);
  }
  function thumbUrl(id) { return "https://i.ytimg.com/vi/" + id + "/mqdefault.jpg"; }
  function attachPreview(thumb) {
    var id = thumb.getAttribute("data-vid");
    if (!id || thumb.getAttribute("data-loaded")) { return; }
    var img = document.createElement("img");
    img.alt = ""; img.loading = "lazy"; img.decoding = "async"; img.referrerPolicy = "no-referrer";
    img.src = thumbUrl(id);
    thumb.insertBefore(img, thumb.firstChild);
    thumb.setAttribute("data-loaded", "1");
  }
  function videoCard(ref, idx) {
    var v = resolveVideo(ref);
    if (!v || !v.title) { return null; }
    var a = h("a", "vcard"); a.href = videoHref(v); ext(a);
    a.setAttribute("aria-label", v.title + " \u2014 " + t("video_open_yt"));
    var th = h("div", "vthumb");
    if (v.id) { th.setAttribute("data-vid", v.id); }
    var play = h("span", "play"); play.appendChild(icon("play")); th.appendChild(play);
    if (v.id && previewsOn) { attachPreview(th); }
    var body = h("div", "vbody");
    body.appendChild(h("b", "", v.title));
    if (v.chan) { body.appendChild(h("span", "chan", t("video_channel") + ": " + v.chan)); }
    var tags = h("small");
    tags.appendChild(h("span", "tag" + (v.id ? " hit" : ""), v.id ? t("video_direct") : t("video_search")));
    if (v.official) { tags.appendChild(h("span", "tag official", t("video_official"))); }
    if (v.id && v.vlang === "uz") { tags.appendChild(h("span", "tag", t("video_lang_uz"))); }
    body.appendChild(tags);
    add(a, th, body);
    return setI(a, idx || 0);
  }
  function videoBlock(title, refs) {
    var videos = (refs || []).map(resolveVideo).filter(function (v) { return v && v.title; });
    if (!videos.length) { return null; }
    var box = h("div");
    box.appendChild(h("h2", "h2", title));
    var anyDirect = videos.some(function (v) { return !!v.id; });
    if (anyDirect) {
      var bar = h("div", "actions");
      var lb = h("button", "btn btn-ghost btn-sm", t("videos_load")); lb.type = "button";
      lb.addEventListener("click", function () {
        previewsOn = true;
        Array.prototype.forEach.call(box.querySelectorAll(".vthumb"), attachPreview);
        lb.disabled = true;
      });
      add(bar, lb, h("span", "small", t("videos_load_note")));
      box.appendChild(bar);
    }
    var g = h("div", "vgrid stagger");
    videos.forEach(function (v, i) { var c = videoCard(v, i); if (c) { g.appendChild(c); } });
    add(box, g, h("p", "note", t("video_privacy")));
    return box;
  }

  // ---------- OneID (ixtiyoriy, hozircha o'chiq: CFG.oneId.enabled = false) ----------
  var OneIDAuth = (function () {
    var C = CFG.oneId;
    var STATE_KEY = "oneid_state";
    var AUTH_ENDPOINT = C.authEndpoint || "https://sso.egov.uz/sso/oauth/Authorization.do";
    function isEnabled() { return !!(C.enabled && C.clientId && isHttps(C.redirectUri) && isHttps(C.backendEndpoint)); }
    // CSRF himoyasi: kriptografik tasodifiy "state"
    function newState() {
      var a = new Uint8Array(16);
      (window.crypto || window.msCrypto).getRandomValues(a);
      return Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    }
    function sameString(a, b) {
      if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) { return false; }
      var diff = 0;
      for (var i = 0; i < a.length; i++) { diff |= a.charCodeAt(i) ^ b.charCodeAt(i); }
      return diff === 0;
    }
    // Parametr nomlarini OneID rasmiy hujjatiga qarab tekshiring
    function buildAuthUrl(state) {
      var q = [["grant_type", "one_authorization_code"], ["client_id", C.clientId], ["redirect_uri", C.redirectUri],
        ["scope", C.scope || ""], ["state", state]];
      return AUTH_ENDPOINT + "?" + q.map(function (p) { return encodeURIComponent(p[0]) + "=" + encodeURIComponent(p[1]); }).join("&");
    }
    function start() {
      if (!isEnabled()) { return false; }
      var s = newState();
      sessionStorage.setItem(STATE_KEY, s);
      window.location.assign(buildAuthUrl(s));
      return true;
    }
    function parseCallback(search) {
      var p = new URLSearchParams(search || "");
      return { code: p.get("code"), state: p.get("state"), error: p.get("error") };
    }
    // Callback: state ni tekshiradi, keyin code ni BACKENDga yuboradi (client_secret hech qachon brauzerda bo'lmaydi)
    function handleCallback(search) {
      var r = parseCallback(search);
      if (!r.code && !r.state && !r.error) { return Promise.resolve({ ok: false, reason: "none" }); }
      var saved = null;
      try { saved = sessionStorage.getItem(STATE_KEY); sessionStorage.removeItem(STATE_KEY); } catch (e) { saved = null; }
      if (!isEnabled()) { return Promise.resolve({ ok: false, reason: "disabled" }); }
      if (r.error || !r.code) { return Promise.resolve({ ok: false, reason: "error" }); }
      if (!sameString(saved, r.state)) { return Promise.resolve({ ok: false, reason: "state" }); }
      return fetch(C.backendEndpoint, {
        method: "POST", credentials: "omit", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: r.code, state: r.state, redirectUri: C.redirectUri })
      }).then(function (res) {
        if (!res.ok) { throw new Error("HTTP " + res.status); }
        return res.json().catch(function () { return {}; });
      }).then(function (data) { return { ok: true, data: data }; })
        .catch(function () { return { ok: false, reason: "backend" }; });
    }
    return { isEnabled: isEnabled, newState: newState, buildAuthUrl: buildAuthUrl, start: start, parseCallback: parseCallback, handleCallback: handleCallback, STATE_KEY: STATE_KEY };
  })();

  function confirmOneId() {
    var go = h("button", "btn btn-red", t("oneid_continue")); go.type = "button";
    go.addEventListener("click", function () { closeModal(); if (!OneIDAuth.start()) { toast(t("oneid_no_backend")); } });
    var cancel = h("button", "btn btn-ghost", t("oneid_cancel")); cancel.type = "button";
    cancel.addEventListener("click", closeModal);
    openModal(t("oneid_warn_title"), [h("p", "crisis", t("oneid_warn")), h("p", "", t("oneid_warn2"))], [cancel, go]);
  }
  function oneIdPanel() {
    if (!OneIDAuth.isEnabled()) { return null; }
    var box = h("div", "panel"); box.id = "oneid-panel";
    var btn = h("button", "btn btn-ghost", t("oneid_btn")); btn.type = "button"; btn.id = "oneid-btn";
    btn.addEventListener("click", confirmOneId);
    add(box, h("h3", "", t("oneid_title")), h("p", "small", t("oneid_panel")), btn);
    if (oneIdMessage) { var m = h("p", "note", oneIdMessage); m.id = "oneid-msg"; box.appendChild(m); }
    return box;
  }
  function runOneIdCallback() {
    if (!OneIDAuth.isEnabled()) { return; }
    var s = window.location.search;
    if (!s) { return; }
    var r = OneIDAuth.parseCallback(s);
    if (!r.code && !r.state && !r.error) { return; }
    oneIdMessage = t("oneid_processing");
    OneIDAuth.handleCallback(s).then(function (res) {
      try { history.replaceState(null, "", window.location.pathname + window.location.hash); } catch (e) { /* e'tiborsiz */ }
      oneIdMessage = res.ok ? t("oneid_ok") : (res.reason === "state" ? t("oneid_bad_state") : t("oneid_fail"));
      toast(oneIdMessage);
      render(currentRoute);
    });
  }

  // ---------- sahifalar ----------
  // Har bir menyu sahifasiga mos videolar (DATA.portal.page_videos)
  function pageVideos(name) {
    var pv = P().page_videos || {};
    return videoBlock(P().page_videos_title || t("videos_title"), pv[name] || []);
  }
  function appendVideos(parent, name) {
    var b = pageVideos(name);
    if (b) { parent.appendChild(b); }
    return b;
  }
  function serviceCard(s, i) {
    var a = h("a", "svc"); a.href = "#/service/" + s.key;
    var ico = h("span", "bigico"); ico.appendChild(filledIcon(s.key));
    var go = h("span", "go"); go.appendChild(icon("arrow"));
    add(a, ico, h("h3", "", s.title), h("span", "sub", s.summary), go);
    return setI(a, i);
  }
  function helpRow() {
    var row = h("div", "row-help stagger");
    [["1146", "hl_label_helpline", "hl_sub_1146"], ["112", "hl_label_emergency", "hl_sub_112"]].forEach(function (c, i) {
      var card = h("div", "helpcard");
      var a = h("a", "main"); a.href = "tel:" + c[0];
      var tx = h("span");
      add(tx, h("small", "", t(c[1])), h("b", "", c[0]), h("small", "", t(c[2])));
      add(a, icon("phone"), tx);
      add(card, a, copyBtn(c[0], c[0]));
      row.appendChild(setI(card, i));
    });
    var inf = h("div", "infocard");
    add(inf, icon("lock"), add(h("span"), h("b", "", t("privacy_card_title")), h("span", "", t("privacy_card_text"))));
    row.appendChild(setI(inf, 2));
    var ex = h("button", "exitcard"); ex.type = "button";
    add(ex, icon("broom"), add(h("span"), h("b", "", t("exit_cta")), h("small", "", t("exit_sub"))));
    ex.addEventListener("click", quickExit);
    row.appendChild(setI(ex, 3));
    return row;
  }
  // Hero tasviri: CFG.heroImage ko'rsatilgan bo'lsa shu surat, yuklanmasa
  // o'rnini SVG chizma egallaydi. Shu sababli rasm bo'lmasa ham sahifa to'liq.
  function heroArt() {
    var box = h("div", "heroart");
    var svg = illustration();
    box.appendChild(svg);
    var src = typeof CFG.heroImage === "string" ? CFG.heroImage.trim() : "";
    if (!src) { return box; }
    var img = document.createElement("img");
    img.className = "hero-photo";
    img.alt = t("hero_img_alt");
    img.decoding = "async";
    img.hidden = true;
    img.addEventListener("load", function () {
      img.hidden = false;
      if (svg.parentNode) { svg.parentNode.removeChild(svg); }
    });
    img.addEventListener("error", function () {
      if (img.parentNode) { img.parentNode.removeChild(img); }   // chizma qoladi
    });
    img.src = src;
    box.appendChild(img);
    return box;
  }
  function viewHome(v) {
    var hero = h("section", "hero");
    add(hero, h("span", "shape h1s"), h("span", "shape h2s"), skyline());
    var wrap = h("div", "wrap");
    var left = h("div");
    var shield = h("div", "shield");
    add(shield, icon("shield"), h("span", "", t("audience")));
    var priv = privateAction(h("a", "btn btn-primary"));
    add(priv, icon("chat"), h("span", "", t("private_btn2")), icon("arrow"));
    add(left, h("h1", "", t("hero_title2")), h("p", "lead", t("hero_lead2")), shield, priv);
    var il = h("div", "illus-wrap");
    var f1 = h("span", "hfloat hf1"); f1.appendChild(heartSvg());
    var f2 = h("span", "hfloat hf2"); f2.appendChild(heartSvg());
    var f3 = h("span", "hfloat hf3"); f3.appendChild(heartSvg());
    add(il, heroArt(), f1, f2, f3);
    var listen = h("aside", "listen");
    add(listen, sparks(), h("h2", "script", t("listen")));
    if (CFG.mainPhone) {
      var bar = h("div", "phonebar");
      var a = h("a", "num"); a.href = "tel:" + digits(CFG.mainPhone);
      add(a, icon("phone"), h("span", "", CFG.mainPhone));
      add(bar, a, copyBtn(digits(CFG.mainPhone), CFG.mainPhone));
      add(listen, bar, h("span", "swoosh"));
    } else { listen.appendChild(callBtn("1146")); }
    var tg = h("div", "together script"); add(tg, h("span", "", t("together")), heartSvg());
    listen.appendChild(tg);
    add(wrap, left, il, listen);
    hero.appendChild(wrap);
    v.appendChild(hero);
    var sec = h("section", "block");
    var w2 = h("div", "wrap");
    w2.appendChild(add(h("div", "sectitle"), h("span", "pill", t("services_title2"))));
    var g = h("div", "grid6 stagger");
    P().services.forEach(function (s, i) { g.appendChild(serviceCard(s, i)); });
    w2.appendChild(g);
    w2.appendChild(helpRow());
    appendVideos(w2, "home");
    sec.appendChild(w2);
    v.appendChild(sec);
  }
  function sourcesBlock() {
    var box = h("div");
    box.appendChild(h("h2", "h2", P().sources_title));
    var g = h("div", "srcgrid");
    P().sources.forEach(function (s) {
      var a = h("a", "src"); a.href = s.url; ext(a);
      add(a, h("b", "", s.url.replace("https://", "")), h("small", "", s.title));
      g.appendChild(a);
    });
    box.appendChild(g);
    return box;
  }
  function viewHelp(v) {
    var w = h("div", "wrap"); w.style.paddingTop = "1.5rem"; w.style.paddingBottom = "1rem";
    w.appendChild(h("h1", "page", t("nav_help")));
    var g = h("div", "grid6 stagger");
    P().services.forEach(function (s, i) { g.appendChild(serviceCard(s, i)); });
    w.appendChild(g);
    w.appendChild(h("h2", "h2", t("extras_help_title")));
    P().extra_groups.forEach(function (gr) {
      var box = h("section", "groupbox");
      add(box, h("h3", "", gr.title), h("p", "small", gr.intro));
      var gg = h("div", "grid-auto stagger");
      gr.items.forEach(function (it, i) {
        var c = h("div", "panel"); c.style.margin = "0";
        add(c, h("h3", "", it.title), h("p", "", it.text));
        var act = h("div", "actions");
        (it.calls || []).forEach(function (n) { act.appendChild(callBtn(n, true)); });
        if (it.url) { var ua = h("a", "btn btn-ghost btn-sm", t("service_site")); ua.href = it.url; ext(ua); act.appendChild(ua); }
        act.appendChild(formBtn(it.form, it.title, {}, t("form_apply")));
        c.appendChild(act);
        gg.appendChild(setI(c, i));
      });
      box.appendChild(gg);
      if (gr.bottom_call) {
        var bc = h("div", "callrow");
        add(bc, h("b", "", t("extras_bottom") + ":"), callBtn(gr.bottom_call));
        box.appendChild(bc);
      }
      w.appendChild(box);
    });
    w.appendChild(h("h2", "h2", P().extra_other_title));
    var eg = h("div", "grid-auto stagger");
    P().extra.forEach(function (x, i) {
      var c = h("div", "panel"); c.style.margin = "0";
      add(c, h("h3", "", x.title), h("p", "", x.text));
      if (x.call) { c.appendChild(callBtn(x.call, true)); }
      eg.appendChild(setI(c, i % 8));
    });
    w.appendChild(eg);
    w.appendChild(h("p", "note", P().extras_disclaimer));
    var tagl = h("p", "script", P().extras_tagline); tagl.style.fontSize = "1.2rem"; tagl.style.color = "var(--p800)";
    w.appendChild(tagl);
    w.appendChild(sourcesBlock());
    var low = h("div", "callrow"); low.id = "help-bottom-103";
    add(low, h("b", "", t("extras_bottom") + ":"), callBtn("103"));
    w.appendChild(low);
    appendVideos(w, "help");
    v.appendChild(w);
  }
  function findService(key) {
    var list = P().services;
    for (var i = 0; i < list.length; i++) { if (list[i].key === key) { return list[i]; } }
    return null;
  }
  function numbered(items, withVideoAndApply) {
    var box = h("div", "stagger");
    items.forEach(function (it, i) {
      var d = h("details", "item");
      var s = h("summary");
      add(s, h("span", "num", String(i + 1)), h("span", "", it.title));
      d.appendChild(s);
      var b = h("div", "ibody");
      var p1 = h("p"); add(p1, h("span", "lbl", t("what_label") + " "), h("span", "", it.what));
      var p2 = h("p"); add(p2, h("span", "lbl", t("where_label") + " "), h("span", "", it.where));
      add(b, p1, p2);
      if (withVideoAndApply) {
        var act = h("div", "actions");
        var iv = resolveVideo(it.video);
        if (iv && iv.title) {
          var vl = h("a", "btn btn-ghost btn-sm"); vl.href = videoHref(iv); ext(vl);
          add(vl, icon("play"), h("span", "", iv.title + " (YouTube)"));
          act.appendChild(vl);
          if (iv.id) { act.appendChild(h("span", "tag hit", t("video_direct"))); }
        }
        act.appendChild(formBtn("course", it.title, {}, t("form_apply")));
        b.appendChild(act);
      }
      d.appendChild(b);
      box.appendChild(setI(d, i % 10));
    });
    return box;
  }
  function accordion(items) {
    var box = h("div");
    items.forEach(function (x) {
      var d = h("details", "item");
      d.appendChild(add(h("summary"), h("span", "", x.title)));
      d.appendChild(add(h("div", "ibody"), h("p", "", x.text)));
      box.appendChild(d);
    });
    return box;
  }
  function viewService(v, key) {
    var s = findService(key);
    if (!s) { viewHome(v); return; }
    var w = h("div", "wrap"); w.style.paddingBottom = "1rem";
    var back = h("a", "back"); back.href = "#/help";
    add(back, icon("back"), h("span", "", t("back_help")));
    w.appendChild(back);
    w.appendChild(h("h1", "page", s.title));
    w.appendChild(h("p", "", s.intro));
    if (s.key === "legal") { w.appendChild(h("p", "note", t("alt_audience_note"))); }
    if (s.calls && s.calls.length) {
      var cr = h("div", "callrow");
      s.calls.forEach(function (n) { cr.appendChild(callBtn(n)); });
      w.appendChild(cr);
    }
    if (s.crisis) { w.appendChild(h("div", "crisis", s.crisis)); }
    if (s.apply) {
      var an = h("p", "note", t("apply_note")); an.id = "apply-note"; w.appendChild(an);
      var op = oneIdPanel(); if (op) { w.appendChild(op); }
    }
    serviceHead(w, s);
    if (s.items && s.items.length) {
      w.appendChild(h("h2", "h2", s.items_title));
      w.appendChild(numbered(s.items, !!s.apply));
    }
    (s.lists || []).forEach(function (l) {
      w.appendChild(h("h2", "h2", l.title));
      var ul = h("ul", "clean");
      l.items.forEach(function (x) { ul.appendChild(h("li", "", x)); });
      w.appendChild(ul);
    });
    if (s.cv) {
      w.appendChild(h("h2", "h2", s.cv.title));
      w.appendChild(h("pre", "cv", s.cv.text));
      var cb = h("button", "btn btn-ghost btn-sm", t("cv_copy")); cb.type = "button"; cb.id = "cv-copy";
      cb.addEventListener("click", function () { copyText(s.cv.text, s.cv.title); });
      w.appendChild(cb);
    }
    if (s.links && s.links.length) {
      if (s.links_title) { w.appendChild(h("h2", "h2", s.links_title)); }
      var lg = h("div", "srcgrid");
      s.links.forEach(function (l) {
        var a = h("a", "src");
        if (l.url) { a.href = l.url; ext(a); } else { a.href = "#/" + l.route; }
        var sp = h("span"); sp.appendChild(h("b", "", l.title));
        if (l.note) { sp.appendChild(h("small", "", l.note)); }
        a.appendChild(sp);
        lg.appendChild(a);
      });
      w.appendChild(lg);
    }
    if (s.videos && s.videos.length) {
      var svb = videoBlock(s.videos_title || P().page_videos_title, s.videos);
      if (svb) { w.appendChild(svb); }
    }
    if (s.anon_chat) {
      var box = h("div", "panel");
      var ab = privateAction(h("a", "btn btn-primary"));
      ab.textContent = t("anon_chat");
      add(box, ab, h("p", "small", t("anon_note")));
      w.appendChild(box);
    }
    (s.notes || []).forEach(function (n) { w.appendChild(h("p", "note", n)); });
    if (s.show_law) {
      var law = L10().law;
      w.appendChild(h("h2", "h2", t("law_basics_title")));
      w.appendChild(accordion(law.topics));
      w.appendChild(h("h2", "h2", t("law_contacts_title")));
      w.appendChild(accordion(law.contacts));
      w.appendChild(sourcesBlock());
      w.appendChild(h("p", "small", law.disclaimer));
    }
    v.appendChild(w);
  }
  function viewBlog(v) {
    var w = h("div", "wrap"); w.style.paddingTop = "1.5rem";
    w.appendChild(h("h1", "page", t("blog_title")));
    var box = h("div", "stagger");
    P().blog.forEach(function (b, i) {
      var d = h("details", "item");
      d.appendChild(add(h("summary"), h("span", "", b.title)));
      var body = h("div", "ibody"); var p = h("p", "", b.text); p.style.whiteSpace = "pre-line";
      d.appendChild(add(body, p));
      box.appendChild(setI(d, i));
    });
    w.appendChild(box);
    appendVideos(w, "blog");
    v.appendChild(w);
  }
  function socials() {
    var box = h("div", "socials");
    var defs = [["telegram", CFG.social.telegram || CFG.botUrl, "Telegram"], ["youtube", CFG.social.youtube, "YouTube"],
      ["facebook", CFG.social.facebook, "Facebook"], ["instagram", CFG.social.instagram, "Instagram"]];
    defs.forEach(function (d) {
      if (!isHttps(d[1])) { return; }
      var a = h("a"); a.href = d[1]; ext(a); a.setAttribute("aria-label", d[2]);
      a.appendChild(icon(d[0]));
      box.appendChild(a);
    });
    return box;
  }
  function viewAbout(v) {
    var w = h("div", "wrap"); w.style.paddingTop = "1.5rem";
    var a = P().about;
    w.appendChild(h("h1", "page", t("about_title")));
    a.text.forEach(function (p) { w.appendChild(h("p", "", p)); });
    w.appendChild(h("h2", "h2", a.goals_title));
    var ul = h("ul", "clean");
    a.goals.forEach(function (g) { ul.appendChild(h("li", "", g)); });
    w.appendChild(ul);
    w.appendChild(h("h2", "h2", a.honest_title));
    w.appendChild(h("p", "note", a.honest));
    w.appendChild(h("h2", "h2", t("footer_contacts")));
    var cr = h("div", "callrow");
    CFG.numbers.forEach(function (n) { cr.appendChild(callBtn(n)); });
    w.appendChild(cr);
    var info = h("div", "panel");
    if (CFG.mainPhone) {
      var pa = h("a", "", CFG.mainPhone); pa.href = "tel:" + digits(CFG.mainPhone);
      var line = h("p"); add(line, h("b", "", t("our_line") + ": "), pa, copyBtn(digits(CFG.mainPhone), CFG.mainPhone, true));
      info.appendChild(line);
    }
    var so = socials();
    if (so.children.length) { info.appendChild(so); }
    if (info.children.length) { w.appendChild(info); }
    var op = oneIdPanel(); if (op) { w.appendChild(op); }
    w.appendChild(sourcesBlock());
    appendVideos(w, "about");
    v.appendChild(w);
  }
  function viewNotFound(v) {
    var w = h("div", "wrap"); w.style.paddingTop = "2rem";
    w.appendChild(h("h1", "page", t("page_not_found")));
    var a = h("a", "btn btn-primary"); a.href = "#/home"; a.textContent = t("back_home");
    w.appendChild(a);
    v.appendChild(w);
  }

  // ---------- footer ----------
  function renderFooter() {
    var f = document.getElementById("footer");
    clear(f);
    f.appendChild(wave());
    var w = h("div", "wrap");
    var row = h("div", "frow");
    var brand = h("a", "brand"); brand.href = "#/home";
    var logo = svgEl("svg", { viewBox: "0 0 64 64", "aria-hidden": "true", focusable: "false" });
    paint(logo, [["path", { d: "M32 58S6 42 6 22a14 14 0 0 1 26-7 14 14 0 0 1 26 7c0 20-26 36-26 36z", fill: "#efe9fd", stroke: "#fff", "stroke-width": "3" }],
      ["circle", { cx: "32", cy: "24", r: "6", fill: "#4a1d96" }], ["circle", { cx: "21", cy: "28", r: "4.5", fill: "#7c4dde" }], ["circle", { cx: "43", cy: "28", r: "4.5", fill: "#7c4dde" }],
      ["path", { d: "M22 46c0-7 4.5-11 10-11s10 4 10 11z", fill: "#4a1d96" }]]);
    add(brand, logo, h("span", "", "")); brand.lastChild.appendChild(h("b", "", "Ochiq Muloqot"));
    var tag = h("div", "ftag script"); add(tag, h("span", "", t("footer_tagline")), heartSvg());
    add(row, brand, h("span", "fdiv"), tag, socials());
    w.appendChild(row);
    var g = h("div", "fgrid");
    var c1 = h("div"); add(c1, h("h3", "", "Ochiq Muloqot"), h("p", "small", t("footer_note")));
    var c2 = h("div"); c2.appendChild(h("h3", "", t("footer_numbers")));
    var ul = h("ul");
    CFG.numbers.forEach(function (n) {
      var li = h("li"); var a = h("a", "", n + " - " + (P().call_labels[n] || "")); a.href = "tel:" + digits(n);
      add(li, a, copyBtn(n, n));
      ul.appendChild(li);
    });
    c2.appendChild(ul);
    var c3 = h("div"); c3.appendChild(h("h3", "", t("footer_contacts")));
    if (CFG.mainPhone) {
      var pa = h("a", "", CFG.mainPhone); pa.href = "tel:" + digits(CFG.mainPhone);
      c3.appendChild(add(h("p"), pa));
    }
    var ca = privateAction(h("a", "", CFG.botUrl ? t("bot_connect") : t("contact_title")));
    c3.appendChild(add(h("p"), ca));
    P().sources.slice(0, 3).forEach(function (s) {
      var sa = h("a", "", s.url.replace("https://", "")); sa.href = s.url; ext(sa);
      c3.appendChild(add(h("p", "small"), sa));
    });
    add(g, c1, c2, c3);
    w.appendChild(g);
    f.appendChild(w);
  }

  // ---------- xarita ----------
  // Leaflet loyiha ichida saqlanadi (public/vendor/leaflet): tashqi CDN ga
  // so'rov yuborilmaydi, shuning uchun foydalanuvchining IP si uchinchi tomonga
  // ko'rinmaydi va CDN ishlamay qolsa ham xarita ochiladi.
  var LEAFLET_JS = "vendor/leaflet/leaflet.js";
  var LEAFLET_CSS = "vendor/leaflet/leaflet.css";
  var OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];
  var RADII = [3000, 10000, 30000];
  var MAX_SHOWN = 5;
  var mapState = { status: "", kind: "", stations: [], current: null, pickMode: false, ready: false, sos: null };
  var map = null, userLayer, stationLayer, routeLayer;

  function setStatus(text, kind) {
    mapState.status = text; mapState.kind = kind || "";
    var s = document.getElementById("status");
    if (!s) { return; }
    s.textContent = text;
    s.className = "status" + (kind ? " " + kind : "");
  }
  function loadLeaflet() {
    return new Promise(function (resolve, reject) {
      if (window.L) { resolve(); return; }
      var css = document.createElement("link");
      css.rel = "stylesheet"; css.href = LEAFLET_CSS;
      document.head.appendChild(css);
      var js = document.createElement("script");
      js.src = LEAFLET_JS;
      js.onload = function () { resolve(); };
      js.onerror = function () { reject(new Error("leaflet")); };
      document.head.appendChild(js);
    });
  }
  function destroyMap() {
    if (map && map.remove) { try { map.remove(); } catch (e) { /* e'tiborsiz */ } }
    map = null; mapState.ready = false; mapState.stations = []; mapState.current = null; mapState.pickMode = false;
  }
  function initMap() {
    if (mapState.ready || !document.getElementById("map")) { return; }
    mapState.ready = true;
    map = L.map("map").setView([41.3, 64.5], 6);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener noreferrer">OpenStreetMap</a>'
    }).addTo(map);
    userLayer = L.layerGroup().addTo(map);
    stationLayer = L.layerGroup().addTo(map);
    routeLayer = L.layerGroup().addTo(map);
    map.on("click", function (e) {
      if (!mapState.pickMode) { return; }
      mapState.pickMode = false;
      var pb = document.getElementById("btn-pick"); if (pb) { pb.textContent = t("pick_btn"); }
      setUser(e.latlng.lat, e.latlng.lng, 0);
    });
  }
  function haversine(lat1, lon1, lat2, lon2) {
    var R = 6371, rad = Math.PI / 180;
    var dLat = (lat2 - lat1) * rad, dLon = (lon2 - lon1) * rad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  }
  function geoAvailable() {
    var host = location.hostname;
    var secure = window.isSecureContext || host === "localhost" || host === "127.0.0.1" || location.protocol === "file:";
    if (!secure) { return "err_insecure"; }
    if (!navigator.geolocation) { return "err_nogeo"; }
    return "";
  }
  function getPosition(onOk, onFail) {
    var problem = geoAvailable();
    if (problem) { onFail({ code: 0, key: problem }); return; }
    navigator.geolocation.getCurrentPosition(onOk, onFail, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  }
  function geoMessage(err) {
    if (err && err.key) { return t(err.key); }
    if (err && err.code === 1) { return t("err_denied"); }
    if (err && err.code === 3) { return t("err_timeout"); }
    return t("err_default");
  }
  function locate() {
    setStatus(t("locating"));
    getPosition(function (pos) {
      setUser(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy);
    }, function (err) { setStatus(geoMessage(err), "warn"); openRegions(null); });
  }
  function clearMap() {
    if (!mapState.ready) { return; }
    userLayer.clearLayers(); stationLayer.clearLayers(); routeLayer.clearLayers();
    var r = document.getElementById("results"); if (r) { clear(r); }
    mapState.stations = []; mapState.current = null;
    setStatus(t("status_initial"));
  }
  function setUser(lat, lon, acc, region) {
    if (!mapState.ready) { return Promise.resolve(); }
    userLayer.clearLayers(); stationLayer.clearLayers(); routeLayer.clearLayers();
    var r = document.getElementById("results"); if (r) { clear(r); }
    mapState.stations = [];
    mapState.current = { lat: lat, lon: lon, isRegion: !!region };
    L.circleMarker([lat, lon], { radius: 9, color: "#2e1065", fillColor: region ? "#ffc93c" : "#4a1d96", fillOpacity: 1, weight: 3 })
      .bindTooltip(region ? t("region_marker") : t("you_are_here")).addTo(userLayer);
    if (!region && acc && acc < 5000) { L.circle([lat, lon], { radius: acc, color: "#4a1d96", weight: 1, fillOpacity: 0.08 }).addTo(userLayer); }
    map.setView([lat, lon], region ? 12 : 14);
    return findStations(lat, lon);
  }
  function overpass(lat, lon, radius) {
    var q = '[out:json][timeout:25];nwr["amenity"="police"](around:' + radius + "," + lat + "," + lon + ");out center tags 40;";
    function attempt(i, lastErr) {
      if (i >= OVERPASS.length) { return Promise.reject(lastErr); }
      var ctl = new AbortController();
      var timer = setTimeout(function () { ctl.abort(); }, 20000);
      return fetch(OVERPASS[i], {
        method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "data=" + encodeURIComponent(q), signal: ctl.signal
      }).then(function (res) {
        clearTimeout(timer);
        if (!res.ok) { throw new Error("HTTP " + res.status); }
        return res.json();
      }).then(function (json) { return json.elements || []; })
        .catch(function (e) { clearTimeout(timer); return attempt(i + 1, e); });
    }
    return attempt(0, new Error("tarmoq"));
  }
  function findStations(lat, lon) {
    setStatus(t("searching"));
    // Maxfiylik: uchinchi tomonga ~100 m aniqlikdagi koordinata yuboriladi
    var rlat = Math.round(lat * 1000) / 1000, rlon = Math.round(lon * 1000) / 1000;
    function step(i) {
      if (i >= RADII.length) { setStatus(t("none_found"), "warn"); openRegions(mapState.current); return Promise.resolve(); }
      return overpass(rlat, rlon, RADII[i]).then(function (els) {
        var cur = mapState.current;
        if (!cur || cur.lat !== lat || cur.lon !== lon) { return; }
        if (els.length) { showStations(lat, lon, els); return; }
        return step(i + 1);
      }, function () { setStatus(t("err_overpass"), "warn"); openRegions(mapState.current); });
    }
    return step(0);
  }
  function cleanPhone(v) {
    if (typeof v !== "string") { return ""; }
    var first = v.split(";")[0].trim();
    return /^[+\d\s()\-]{5,20}$/.test(first) ? first : "";
  }
  function stationName(st) { return st.names[lang] || st.names.uz || st.names.any || t("unnamed"); }
  function showStations(lat, lon, elements) {
    var list = [];
    elements.forEach(function (e) {
      var la = e.lat !== undefined ? e.lat : (e.center ? e.center.lat : null);
      var lo = e.lon !== undefined ? e.lon : (e.center ? e.center.lon : null);
      if (la === null || lo === null) { return; }
      var tg = e.tags || {};
      list.push({ names: { uz: tg["name:uz"], ru: tg["name:ru"], en: tg["name:en"], any: tg.name }, lat: la, lon: lo,
        phone: cleanPhone(tg.phone || tg["contact:phone"]), dist: haversine(lat, lon, la, lo) });
    });
    list.sort(function (a, b) { return a.dist - b.dist; });
    list = list.slice(0, MAX_SHOWN);
    if (!list.length) { setStatus(t("none_short"), "warn"); openRegions(mapState.current); return; }
    mapState.stations = list;
    var bounds = L.latLngBounds([[lat, lon]]);
    list.forEach(function (st, idx) {
      var m = L.circleMarker([st.lat, st.lon], { radius: 8, color: "#7a1f16", fillColor: "#d62b1f", fillOpacity: 0.9, weight: 2 })
        .bindTooltip(String(idx + 1) + ". " + stationName(st)).addTo(stationLayer);
      m.on("click", function () { drawRoute(st); });
      bounds.extend([st.lat, st.lon]);
    });
    renderStationList();
    map.fitBounds(bounds, { padding: [30, 30], maxZoom: 15 });
    setStatus(t("found", { n: list.length }), "ok");
  }
  function gmapsUrl(st) {
    var c = mapState.current;
    var mode = document.getElementById("mode");
    var u = "https://www.google.com/maps/dir/?api=1";
    if (c && !c.isRegion) { u += "&origin=" + encodeURIComponent(c.lat + "," + c.lon); }
    return u + "&destination=" + encodeURIComponent(st.lat + "," + st.lon) + "&travelmode=" + encodeURIComponent(mode ? mode.value : "driving");
  }
  function renderStationList() {
    var box = document.getElementById("results");
    if (!box) { return; }
    clear(box);
    mapState.stations.forEach(function (st, idx) {
      var li = h("li");
      add(li, h("h3", "", (idx + 1) + ". " + stationName(st)), h("p", "", t("approx_km", { d: st.dist.toFixed(st.dist < 10 ? 1 : 0) })));
      var actions = h("div", "actions");
      if (!(mapState.current && mapState.current.isRegion)) {
        var b = h("button", "btn btn-primary btn-sm", t("route_btn")); b.type = "button";
        b.addEventListener("click", function () { drawRoute(st); });
        actions.appendChild(b);
      }
      var g = h("a", "btn btn-ghost btn-sm", t("gmaps_btn")); ext(g); g.href = gmapsUrl(st);
      g.addEventListener("click", function () { g.href = gmapsUrl(st); });
      actions.appendChild(g);
      if (st.phone) {
        var c = h("a", "btn btn-ghost btn-sm", t("call", { phone: st.phone })); c.href = "tel:" + digits(st.phone);
        add(actions, c, copyBtn(digits(st.phone), st.phone, true));
      }
      li.appendChild(actions);
      box.appendChild(li);
    });
  }
  function drawRoute(st) {
    var cur = mapState.current;
    if (!cur || !map || cur.isRegion) { return Promise.resolve(); }
    setStatus(t("routing"));
    var url = "https://router.project-osrm.org/route/v1/driving/" + cur.lon + "," + cur.lat + ";" + st.lon + "," + st.lat + "?overview=full&geometries=geojson";
    return fetch(url).then(function (res) {
      if (!res.ok) { throw new Error("HTTP " + res.status); }
      return res.json();
    }).then(function (data) {
      if (!data.routes || !data.routes.length) { throw new Error("yo'l yo'q"); }
      var r = data.routes[0];
      routeLayer.clearLayers();
      var line = L.geoJSON(r.geometry, { style: { color: "#4a1d96", weight: 5, opacity: 0.85 } }).addTo(routeLayer);
      map.fitBounds(line.getBounds(), { padding: [30, 30] });
      setStatus(t("route_ok", { km: (r.distance / 1000).toFixed(1), min: Math.max(1, Math.round(r.duration / 60)) }), "ok");
    }).catch(function () { setStatus(t("route_fail"), "warn"); });
  }

  // ---------- hududiy ma'lumotnoma (OSM natija bermagan holat uchun zaxira) ----------
  var REGION_WORDS = {
    uz: { police: "ichki ishlar bo'limi", inson: "\u00abInson\u00bb ijtimoiy xizmatlar markazi" },
    ru: { police: "отдел внутренних дел", inson: "центр социальных услуг «Inson»" },
    en: { police: "police station", inson: "Inson social service centre" }
  };
  function gSearch(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
  function nearestRegion(lat, lon) {
    var best = null, bd = Infinity;
    DATA.regions.forEach(function (r) {
      var d = haversine(lat, lon, r.lat, r.lon);
      if (d < bd) { bd = d; best = r; }
    });
    return best;
  }
  function findRegion(key) {
    for (var i = 0; i < DATA.regions.length; i++) { if (DATA.regions[i].key === key) { return DATA.regions[i]; } }
    return null;
  }
  function renderRegion(key) {
    var box = document.getElementById("region-panel");
    if (!box) { return; }
    clear(box);
    var r = findRegion(key);
    if (!r) { return; }
    var wds = REGION_WORDS[lang];
    var p = h("div", "regpanel");
    add(p, h("h3", "", r.name[lang]), h("p", "small", t("region_center", { c: r.city[lang] })));
    p.appendChild(h("h4", "", t("region_helplines")));
    var cr = h("div", "callrow");
    ["1146", "112", "102"].forEach(function (n) { cr.appendChild(callBtn(n, true)); });
    p.appendChild(cr);
    p.appendChild(h("h4", "", t("region_police")));
    p.appendChild(h("p", "", t("region_police_how")));
    var a1 = h("div", "actions");
    var gp = h("a", "btn btn-ghost btn-sm", t("region_g_police")); gp.href = gSearch(wds.police + " " + r.city[lang]); ext(gp);
    var mb = h("button", "btn btn-primary btn-sm", t("region_map_btn")); mb.type = "button"; mb.id = "region-map-btn";
    mb.addEventListener("click", function () { showRegionOnMap(r); });
    add(a1, mb, gp);
    p.appendChild(a1);
    p.appendChild(h("h4", "", t("region_inson")));
    p.appendChild(h("p", "", t("region_inson_how")));
    var a2 = h("div", "actions");
    var gi = h("a", "btn btn-ghost btn-sm", t("region_g_inson")); gi.href = gSearch(wds.inson + " " + r.city[lang]); ext(gi);
    var ih = h("a", "btn btn-ghost btn-sm", "ihma.uz"); ih.href = "https://ihma.uz"; ext(ih);
    add(a2, gi, ih);
    p.appendChild(a2);
    box.appendChild(p);
  }
  function showRegionOnMap(r) {
    if (!mapState.ready) { setStatus(t("map_load_fail"), "warn"); return; }
    setUser(r.lat, r.lon, 0, r);
    var m = document.getElementById("map"); if (m && m.scrollIntoView) { m.scrollIntoView(); }
  }
  // Xarita natija bermasa avtomatik ochiladi; joylashuv ma'lum bo'lsa, eng yaqin hudud tanlanadi
  function openRegions(pos) {
    var det = document.getElementById("regions");
    var sel = document.getElementById("region-select");
    if (!det || !sel) { return; }
    det.setAttribute("open", "");
    if (pos && sel.value === "") {
      var r = nearestRegion(pos.lat, pos.lon);
      if (r) { sel.value = r.key; renderRegion(r.key); toast(t("region_suggest")); }
    }
  }
  function regionSection() {
    var det = h("details", "item"); det.id = "regions";
    det.appendChild(add(h("summary"), h("span", "", t("regions_title"))));
    var body = h("div", "ibody");
    body.appendChild(h("p", "", t("regions_intro")));
    var lab = h("label", "small", t("region_label") + " ");
    var sel = h("select", "regsel"); sel.id = "region-select";
    var op0 = h("option", "", t("region_pick")); op0.value = ""; sel.appendChild(op0);
    DATA.regions.forEach(function (r) { var o = h("option", "", r.name[lang]); o.value = r.key; sel.appendChild(o); });
    sel.addEventListener("change", function () { renderRegion(sel.value); });
    lab.appendChild(sel);
    body.appendChild(lab);
    var panel = h("div"); panel.id = "region-panel";
    body.appendChild(panel);
    det.appendChild(body);
    return det;
  }

  // ---------- SOS ----------
  // MUHIM: bu funksiya hech qaerga signal YUBORMAYDI. U joylashuvni aniqlaydi, qo'ng'iroq tugmalarini
  // ko'rsatadi va foydalanuvchi O'ZI yuboradigan joylashuv havolasini tayyorlaydi.
  function renderSos(pos) {
    var box = document.getElementById("sos-panel");
    if (!box) { return; }
    clear(box);
    box.hidden = false;
    box.appendChild(h("h2", "", t("sos_title")));
    box.appendChild(h("p", "soswarn", t("sos_disclaimer")));
    var cr = h("div", "callrow");
    ["102", "112"].forEach(function (n) { cr.appendChild(callBtn(n)); });
    box.appendChild(cr);
    if (!pos) { box.appendChild(h("p", "", t("sos_no_location"))); return; }
    var link = "https://www.google.com/maps?q=" + pos.lat.toFixed(5) + "," + pos.lon.toFixed(5);
    var msg = t("sos_msg", { link: link });
    box.appendChild(h("p", "", t("sos_coords", { c: pos.lat.toFixed(5) + ", " + pos.lon.toFixed(5) })));
    box.appendChild(h("code", "", link));
    box.appendChild(h("p", "lbl", t("sos_share")));
    var act = h("div", "actions");
    var sms = h("a", "btn btn-ghost btn-sm", "SMS"); sms.href = "sms:?&body=" + encodeURIComponent(msg);
    var tg = h("a", "btn btn-ghost btn-sm", "Telegram"); tg.href = "https://t.me/share/url?url=" + encodeURIComponent(link) + "&text=" + encodeURIComponent(msg.replace(link, "").trim()); ext(tg);
    var wa = h("a", "btn btn-ghost btn-sm", "WhatsApp"); wa.href = "https://wa.me/?text=" + encodeURIComponent(msg); ext(wa);
    var cp = h("button", "btn btn-ghost btn-sm", t("sos_copy")); cp.type = "button"; cp.id = "sos-copy";
    cp.addEventListener("click", function () { copyText(msg, t("sos_copy")); });
    add(act, sms, tg, wa, cp);
    box.appendChild(act);
  }
  function sos() {
    renderSos(null);
    setStatus(t("sos_locating"));
    getPosition(function (pos) {
      var p = { lat: pos.coords.latitude, lon: pos.coords.longitude };
      mapState.sos = p;
      renderSos(p);
      setUser(p.lat, p.lon, pos.coords.accuracy);
    }, function (err) { renderSos(null); setStatus(geoMessage(err), "warn"); });
  }
  function viewMap(v) {
    var w = h("div", "wrap"); w.style.paddingTop = "1.5rem";
    w.appendChild(h("h1", "page", t("map_title")));
    w.appendChild(h("p", "note", t("map_auto") + " " + t("map_ext")));
    w.appendChild(h("p", "note", t("privacy_label") + " " + t("map_privacy")));
    var bar = h("div", "sosbar");
    var sb = h("button", "sos", t("sos_btn")); sb.type = "button"; sb.id = "btn-sos";
    sb.addEventListener("click", sos);
    var cr = h("span", "callrow"); cr.style.margin = "0";
    ["102", "112"].forEach(function (n) { cr.appendChild(callBtn(n, true)); });
    add(bar, sb, cr);
    w.appendChild(bar);
    var sp = h("div", "sospanel"); sp.id = "sos-panel"; sp.hidden = true;
    w.appendChild(sp);
    var ctl = h("div", "controls");
    var bl = h("button", "btn btn-primary btn-sm", t("btn_locate")); bl.type = "button"; bl.id = "btn-locate";
    var bp = h("button", "btn btn-ghost btn-sm", t("pick_btn")); bp.type = "button"; bp.id = "btn-pick";
    var bc = h("button", "btn btn-ghost btn-sm", t("btn_clear")); bc.type = "button"; bc.id = "btn-clear";
    var lab = h("label"); lab.appendChild(h("span", "", t("mode_label")));
    var sel = h("select"); sel.id = "mode";
    [["driving", "mode_driving"], ["walking", "mode_walking"], ["transit", "mode_transit"]].forEach(function (o) {
      var op = h("option", "", t(o[1])); op.value = o[0]; sel.appendChild(op);
    });
    lab.appendChild(sel);
    add(ctl, bl, bp, bc, lab);
    w.appendChild(ctl);
    var st = h("p", "status"); st.id = "status"; st.setAttribute("role", "status"); st.setAttribute("aria-live", "polite");
    w.appendChild(st);
    var mp = h("div"); mp.id = "map"; mp.setAttribute("role", "region"); mp.setAttribute("aria-label", t("map_aria"));
    w.appendChild(mp);
    var rs = h("ol", "stations"); rs.id = "results"; rs.setAttribute("aria-label", t("results_aria"));
    w.appendChild(rs);
    w.appendChild(h("h2", "h2", t("regions_title")));
    w.appendChild(regionSection());
    w.appendChild(h("p", "small", t("map_footnote")));
    w.appendChild(sourcesBlock());
    appendVideos(w, "map");
    v.appendChild(w);
    bl.addEventListener("click", locate);
    bc.addEventListener("click", clearMap);
    bp.addEventListener("click", function () {
      mapState.pickMode = !mapState.pickMode;
      bp.textContent = mapState.pickMode ? t("pick_active") : t("pick_btn");
      if (mapState.pickMode) { setStatus(t("pick_hint")); }
    });
    sel.addEventListener("change", renderStationList);
    // Xarita ochilganda avtomatik: kutubxonani yuklash va joylashuvni so'rash
    setStatus(t("status_initial"));
    loadLeaflet().then(function () {
      if (currentRoute !== "map") { return; }
      initMap();
      if (!mapState.current) { locate(); }
    }).catch(function () { setStatus(t("map_load_fail"), "warn"); openRegions(null); });
  }

  // ---------- ariza shakllari ----------
  // Sayt statik. Ariza qabul qiluvchi server (CFG.forms.endpoint) ulanmagan bo'lsa, ma'lumot HECH QAERGA
  // yuborilmaydi va "qabul qilindi" deb AYTILMAYDI: foydalanuvchiga tayyor ariza matni beriladi.
  var FORMS = CFG.forms;
  function formsLive() { return isHttps(FORMS.endpoint); }
  function slaHours() { var n = parseInt(FORMS.slaHours, 10); return n > 0 ? n : 0; }
  var FIELD = {
    name: { type: "text", label: "f_name", max: 80, ac: "name" },
    phone: { type: "tel", label: "f_phone", max: 20, ac: "tel" },
    address: { type: "text", label: "f_address", max: 160, ac: "street-address" },
    topic: { type: "select", label: "f_topic" },
    desc: { type: "textarea", label: "f_desc", max: 1000 },
    exp: { type: "number", label: "f_exp" },
    sector: { type: "select", label: "f_sector" },
    childAge: { type: "number", label: "f_child_age" },
    course: { type: "fixed", label: "f_course" },
    service: { type: "fixed", label: "f_service" }
  };
  var FORM_KINDS = {
    legal: { steps: [["name", "phone", "address"], ["topic", "desc"]], title: "form_title_legal", ok: "form_ok_legal" },
    course: { steps: [["course", "name", "phone"]], title: "form_title_course", ok: "form_ok_contact" },
    job: { steps: [["sector"], ["name", "exp", "phone"]], title: "form_title_job", ok: "form_ok_contact" },
    medical: { steps: [["service", "name", "phone", "address"], ["desc"]], title: "form_title_medical", ok: "form_ok_legal", emergency: true },
    child: { steps: [["service", "name", "phone", "address"], ["childAge", "desc"]], title: "form_title_child", ok: "form_ok_legal", emergency: true },
    support: { steps: [["service", "name", "phone"], ["desc"]], title: "form_title_support", ok: "form_ok_legal" }
  };
  function validPhone(v) {
    var s = String(v).trim(), d = s.replace(/\D/g, "");
    return /^\+?[\d\s()\-]{9,18}$/.test(s) && d.length >= 9 && d.length <= 12;
  }
  function fieldError(id, value) {
    var v = String(value == null ? "" : value).trim();
    if (id === "address") { return ""; }
    if (!v) { return t("f_required"); }
    if (id === "name" && v.length < 3) { return t("f_name_bad"); }
    if (id === "phone" && !validPhone(v)) { return t("f_phone_bad"); }
    if (id === "desc" && v.length < 10) { return t("f_desc_short"); }
    if (id === "childAge" && (!/^\d{1,2}$/.test(v) || Number(v) > 17)) { return t("f_age_bad"); }
    if (id === "exp" && (!/^\d{1,2}$/.test(v) || Number(v) > 60)) { return t("f_exp_bad"); }
    return "";
  }
  function applicationText(K, subject, values) {
    var lines = [t("form_kind_line", { k: t(K.title) }), t("form_subject_line", { s: subject }), new Date().toISOString().slice(0, 10), ""];
    Object.keys(FIELD).forEach(function (id) {
      var v = String(values[id] == null ? "" : values[id]).trim();
      if (v) { lines.push(t(FIELD[id].label) + ": " + v); }
    });
    return lines.join("\n");
  }
  // Bepul serverlar harakatsizlikdan keyin uxlaydi va birinchi so'rovga
  // uyg'onishi ~1 daqiqa olishi mumkin. Foydalanuvchi ariza oynasini ochganda
  // serverni oldindan turtib qo'yamiz: u shakl to'ldirilgunicha uyg'onib bo'ladi.
  // Javob kutilmaydi, xato ham ahamiyatsiz - bu faqat "uyg'on" signali.
  var warmed = false;
  function warmUp() {
    if (warmed || !formsLive()) { return; }
    warmed = true;
    try {
      fetch(FORMS.endpoint.replace(/\/[^\/]*$/, "/health"), {
        method: "GET", credentials: "omit", cache: "no-store", mode: "cors"
      })["catch"](function () { /* ahamiyatsiz */ });
    } catch (e) { /* ahamiyatsiz */ }
  }

  function submitApplication(payload) {
    if (!formsLive()) { return Promise.resolve({ mode: "local" }); }
    var opt = {
      method: "POST", credentials: "omit",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
    };
    // Vaqt chegarasi: serverdan javob kelmasa, foydalanuvchi cheksiz kutmasin.
    // Chegara o'tsa "error" holatiga tushadi - ariza matni va telefonlar ko'rinadi,
    // ya'ni odam yordamsiz qolmaydi.
    try {
      if (typeof AbortSignal !== "undefined" && AbortSignal.timeout) {
        opt.signal = AbortSignal.timeout(45000);
      }
    } catch (e) { /* eski brauzer - chegarasiz ketadi */ }
    return fetch(FORMS.endpoint, opt)
      .then(function (res) { return { mode: res.ok ? "sent" : "error" }; })
      ["catch"](function () { return { mode: "error" }; });
  }
  function openApplication(kind, subject, opts) {
    opts = opts || {};
    var K = FORM_KINDS[kind];
    if (!K) { return; }
    warmUp();
    var values = {};
    Object.keys(opts.values || {}).forEach(function (k) { values[k] = opts.values[k]; });
    if (kind === "course") { values.course = subject; }
    if (kind === "medical" || kind === "child" || kind === "support") { values.service = subject; }
    var step = 0, total = K.steps.length + 1;
    var body = h("div", "formstep");
    var hpEl = null, submitted = false;

    function fieldNode(id) {
      var def = FIELD[id], wrap = h("div", "field"), lid = "f-" + id;
      var lab = h("label", "", t(def.label)); lab.setAttribute("for", lid);
      var input;
      if (def.type === "select") {
        input = h("select");
        var o0 = h("option", "", t("f_pick")); o0.value = ""; input.appendChild(o0);
        (id === "topic" ? opts.topics : opts.sectors || []).forEach(function (x) { var o = h("option", "", x); o.value = x; input.appendChild(o); });
      } else if (def.type === "textarea") { input = h("textarea"); input.rows = 4; }
      else if (def.type === "fixed") { input = h("input"); input.type = "text"; input.readOnly = true; }
      else {
        input = h("input"); input.type = def.type;
        if (def.type === "number") { input.min = "0"; input.setAttribute("inputmode", "numeric"); }
        if (def.type === "tel") { input.setAttribute("inputmode", "tel"); }
      }
      input.id = lid; input.name = id;
      if (def.max && def.type !== "select") { input.maxLength = def.max; }
      if (def.ac) { input.setAttribute("autocomplete", def.ac); }
      input.value = values[id] != null ? String(values[id]) : "";
      var err = h("p", "err"); err.id = "err-" + id; err.setAttribute("role", "alert");
      input.setAttribute("aria-describedby", err.id);
      input.addEventListener("input", function () {
      values[id] = input.value; wrap.className = "field"; err.textContent = "";
      input.removeAttribute("aria-invalid");
    });
      input.addEventListener("change", function () { values[id] = input.value; });
      add(wrap, lab, input, err);
      return { node: wrap, id: id, err: err, input: input };
    }
    function bar() {
      var b = h("div", "stepper");
      for (var i = 0; i < total; i++) { b.appendChild(h("span", i <= step ? "on" : "")); }
      return add(h("div"), b, h("p", "small", t("form_step", { n: step + 1, m: total })));
    }
    function renderStep() {
      clear(body);
      body.appendChild(bar());
      if (step === 0) {
        if (K.emergency) { body.appendChild(h("p", "soswarn", t("f_emergency"))); }
        body.appendChild(h("p", "note", t("f_privacy")));
      }
      var act = h("div", "actions");
      if (step < K.steps.length) {
        var fields = K.steps[step].map(fieldNode);
        fields.forEach(function (f) { body.appendChild(f.node); });
        if (step > 0) { act.appendChild(backBtn()); }
        var nx = h("button", "btn btn-primary", t("form_next")); nx.type = "button"; nx.id = "form-next";
        nx.addEventListener("click", function () {
          var ok = true;
          fields.forEach(function (f) {
            if (FIELD[f.id].type === "fixed") { return; }
            var e = fieldError(f.id, values[f.id]);
            if (e) {
              f.node.className = "field bad"; f.err.textContent = e;
              f.input.setAttribute("aria-invalid", "true");
              if (ok && f.input.focus) { f.input.focus(); }   // birinchi xatoga fokus
              ok = false;
            } else { f.input.removeAttribute("aria-invalid"); }
          });
          if (ok) { step++; renderStep(); }
        });
        act.appendChild(nx);
        body.appendChild(act);
      } else { renderReview(act); }
      var first = body.querySelector("input:not([readonly]),select,textarea");
      if (first && first.focus) { first.focus(); }
    }
    function backBtn() {
      var b = h("button", "btn btn-ghost", t("form_back")); b.type = "button";
      b.addEventListener("click", function () { step--; renderStep(); });
      return b;
    }
    function renderReview(act) {
      body.appendChild(h("h3", "", t("form_review")));
      var dl = h("dl", "review");
      Object.keys(FIELD).forEach(function (id) {
        var v = String(values[id] == null ? "" : values[id]).trim();
        if (v) { add(dl, h("dt", "", t(FIELD[id].label)), h("dd", "", v)); }
      });
      body.appendChild(dl);
      hpEl = h("input", "hp"); hpEl.type = "text"; hpEl.name = "website"; hpEl.tabIndex = -1;
      hpEl.setAttribute("autocomplete", "off"); hpEl.setAttribute("aria-hidden", "true");
      body.appendChild(hpEl);
      var cons = h("label", "consent");
      var cb = h("input"); cb.type = "checkbox"; cb.id = "f-consent";
      add(cons, cb, h("span", "", t("f_consent")));
      var cerr = h("p", "err"); cerr.setAttribute("role", "alert");
      add(body, cons, cerr);
      act.appendChild(backBtn());
      var send = h("button", "btn btn-primary", t("form_submit")); send.type = "button"; send.id = "form-submit";
      send.addEventListener("click", function () {
        if (hpEl && hpEl.value) { return; }                      // bot tuzog'i
        if (!cb.checked) { cerr.textContent = t("f_consent_req"); return; }
        send.disabled = true; send.textContent = t("form_sending");
        var snapshot = {}; Object.keys(values).forEach(function (k) { snapshot[k] = values[k]; });
        var payload = { kind: kind, subject: subject, lang: lang, values: snapshot, consent: true, website: "", ts: Date.now() };
        submitted = true; modalGuard = null;
        submitApplication(payload).then(function (res) { showResult(res, snapshot); });
      });
      act.appendChild(send);
      body.appendChild(act);
    }
    function showResult(res, snapshot) {
      clear(body);
      if (res.mode === "sent") {
        var h24 = slaHours();
        var box = h("div", "okbox", h24 ? t(K.ok, { h: h24 }) : t("form_ok_plain")); box.id = "form-ok";
        body.appendChild(box);
        return;
      }
      var text = applicationText(K, subject, snapshot);
      body.appendChild(h("h3", "", res.mode === "error" ? t("form_err") : t("form_local_title")));
      var warn = h("p", "soswarn", res.mode === "error" ? t("form_err") : t("form_local_text")); warn.id = "form-local";
      body.appendChild(warn);
      var pre = h("pre", "cv", text); body.appendChild(pre);
      var act = h("div", "actions");
      var cp = h("button", "btn btn-primary btn-sm", t("form_copy")); cp.type = "button"; cp.id = "form-copy";
      cp.addEventListener("click", function () { copyText(text, t(K.title)); });
      act.appendChild(cp);
      ["102", "112", "1146"].forEach(function (n) { act.appendChild(callBtn(n, true)); });
      body.appendChild(act);
      body.appendChild(h("p", "small", t("form_where")));
    }
    var m = openModal(t(K.title), [body], [closeBtn()]);
    m.className = "modal wide";
    renderStep();
    // Foydalanuvchi biror narsa yozgan bo'lsa, yopishdan oldin tasdiq so'raladi.
    modalGuard = function () {
      if (submitted) { return false; }
      return Object.keys(values).some(function (k) {
        return String(values[k] == null ? "" : values[k]).trim() !== ""
          && k !== "course" && k !== "service";
      });
    };
  }
  function formBtn(kind, subject, opts, label) {
    var b = h("button", "btn btn-primary btn-sm", label || t("form_apply")); b.type = "button";
    b.setAttribute("data-form", kind);
    b.addEventListener("click", function () { openApplication(kind, subject, opts); });
    return b;
  }
  function peopleBlock(key, titleKey) {
    var list = (DATA.people && DATA.people[key]) || [];
    if (!list.length) { return null; }
    var box = h("div");
    box.appendChild(h("h2", "h2", t(titleKey)));
    var g = h("div", "vgrid stagger");
    list.forEach(function (p, i) {
      var c = h("div", "panel"); c.style.margin = "0";
      add(c, h("h3", "", p.name), h("p", "small", p.role || ""));
      var act = h("div", "actions");
      if (p.phone) {
        var a = h("a", "btn btn-primary btn-sm"); a.href = "tel:" + digits(p.phone);
        add(a, icon("phone"), h("span", "", p.phone));
        add(act, a, copyBtn(digits(p.phone), p.phone, true));
      }
      if (p.telegram) { var tg = h("a", "btn btn-ghost btn-sm", "Telegram"); tg.href = p.telegram; ext(tg); act.appendChild(tg); }
      if (p.instagram) { var ig = h("a", "btn btn-ghost btn-sm", "Instagram"); ig.href = p.instagram; ext(ig); act.appendChild(ig); }
      c.appendChild(act);
      c.appendChild(h("p", "small", t("people_verified", { v: p.verified })));
      g.appendChild(setI(c, i));
    });
    box.appendChild(g);
    return box;
  }
  function cardGrid(items, numberIt) {
    var g = h("div", "tipgrid stagger");
    items.forEach(function (x, i) {
      var c = h("div", "tip");
      c.appendChild(h("h3", "", (numberIt ? (i + 1) + ". " : "") + x.title));
      c.appendChild(h("p", "", x.text));
      g.appendChild(setI(c, i));
    });
    return g;
  }
  // Har bir xizmatning maxsus bo'limlari (qo'ng'iroq tugmalaridan keyin, 10 turdan oldin)
  function serviceHead(w, s) {
    if (s.key === "legal") {
      w.appendChild(h("h2", "h2", s.officials_title));
      var og = h("div", "vgrid stagger");
      s.officials.forEach(function (o, i) {
        var c = h("div", "panel"); c.style.margin = "0";
        add(c, h("h3", "", o.title), h("p", "", o.text));
        var act = h("div", "actions");
        if (o.call) { act.appendChild(callBtn(o.call, true)); }
        if (o.url) { var a = h("a", "btn btn-ghost btn-sm", o.url.replace("https://", "")); a.href = o.url; ext(a); act.appendChild(a); }
        c.appendChild(act);
        og.appendChild(setI(c, i));
      });
      w.appendChild(og);
      var pb = peopleBlock("legal", "people_legal_title"); if (pb) { w.appendChild(pb); }
      var fa = h("div", "actions");
      var fb = formBtn("legal", s.title, { topics: s.items.map(function (x) { return x.title; }) }, s.form_btn);
      fb.className = "btn btn-primary";
      fa.appendChild(fb);
      w.appendChild(fa);
      w.appendChild(h("h2", "h2", s.laws_title));
      w.appendChild(cardGrid(s.laws, false));
      w.appendChild(h("p", "note", s.laws_note));
    } else if (s.key === "psychology") {
      w.appendChild(h("h2", "h2", s.tips_title));
      w.appendChild(cardGrid(s.tips, true));
      w.appendChild(h("p", "note", s.tips_note));
      var pp = peopleBlock("psychology", "people_psy_title"); if (pp) { w.appendChild(pp); }
    } else if (s.key === "shelter") {
      w.appendChild(h("p", "soswarn", s.privacy_note));
      w.appendChild(h("h2", "h2", s.process_title));
      var ol = h("ol", "clean");
      s.process.forEach(function (x) { ol.appendChild(h("li", "", x)); });
      w.appendChild(ol);
      var act2 = h("div", "actions");
      var mb = h("a", "btn btn-primary", s.map_btn); mb.href = "#/map";
      var rb = h("a", "btn btn-ghost", s.regions_btn); rb.href = "#/map";
      add(act2, mb, rb);
      w.appendChild(act2);
    } else if (s.key === "jobs") {
      w.appendChild(h("h2", "h2", s.sectors_title));
      var sg = h("div", "chips");
      s.sectors.forEach(function (sec) {
        var b = h("button", "chip", sec); b.type = "button"; b.setAttribute("data-sector", sec);
        b.addEventListener("click", function () { openApplication("job", sec, { sectors: s.sectors, values: { sector: sec } }); });
        sg.appendChild(b);
      });
      w.appendChild(sg);
    } else if (s.key === "housing") {
      w.appendChild(h("h2", "h2", s.types_title));
      w.appendChild(cardGrid(s.types, true));
      w.appendChild(h("h2", "h2", s.requirements_title));
      var ul = h("ul", "clean");
      s.requirements.forEach(function (x) { ul.appendChild(h("li", "", x)); });
      w.appendChild(ul);
      var act3 = h("div", "actions");
      var sb = h("a", "btn btn-primary", s.service_btn); sb.href = s.service_url; ext(sb);
      add(act3, sb);
      var hv = resolveVideo(s.video);
      if (hv && hv.title) {
        var vb = h("a", "btn btn-ghost", hv.title + " (YouTube)"); vb.href = videoHref(hv); ext(vb);
        act3.appendChild(vb);
      }
      w.appendChild(act3);
    }
  }

  // ---------- tez chiqish ----------
  // Tartib: sarlavha -> xotira -> o'zgaruvchilar -> sahifa tarkibi -> URL -> chiqish
  function quickExit() {
    try { document.title = "Google"; } catch (e) { /* e'tiborsiz */ }
    try { window.localStorage.removeItem(LANG_KEY); } catch (e) { /* ruxsat yo'q */ }
    try { sessionStorage.clear(); } catch (e) { /* ruxsat yo'q */ }
    try { localStorage.clear(); } catch (e) { /* ruxsat yo'q */ }
    try { destroyMap(); } catch (e) { /* e'tiborsiz */ }
    try {
      mapState.sos = null; mapState.current = null; mapState.stations = []; mapState.status = "";
      previewsOn = false; oneIdMessage = ""; lastFocus = null; modalEl = null;
      if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
      DATA.langs = {}; DATA.regions = [];
    } catch (e) { /* e'tiborsiz */ }
    try { if (document.body) { clear(document.body); } } catch (e) { /* e'tiborsiz */ }
    try { history.replaceState(null, "", window.location.pathname); } catch (e) { /* e'tiborsiz */ }
    window.location.replace(CFG.exitUrl);
  }

  // ---------- yo'nalish ----------
  function parseRoute(raw) {
    var r = String(raw || "").replace(/^#?\/?/, "").replace(/\/+$/, "");
    if (r === "" || r === "home") { return { name: "home", key: "" }; }
    if (r === "legal") { return { name: "service", key: "legal" }; }
    if (r.indexOf("service/") === 0) { return { name: "service", key: r.slice(8) }; }
    if (r === "help" || r === "blog" || r === "map" || r === "about") { return { name: r, key: "" }; }
    return { name: "notfound", key: "" };
  }
  function routeString(p) { return p.name === "service" ? "service/" + p.key : p.name; }
  var firstRender = true;
  // Har bir marshrutning o'z sarlavhasi: brauzer tarixi va skrinrider uchun muhim.
  function pageTitle(p) {
    if (p.name === "service") {
      var s = findService(p.key);
      return s ? s.title : t("page_not_found");
    }
    var map = { home: "page_home_title", help: "nav_help", blog: "blog_title",
                map: "map_title", about: "about_title", notfound: "page_not_found" };
    return t(map[p.name] || "page_home_title");
  }
  function render(raw) {
    var p = parseRoute(raw);
    var wasMap = currentRoute === "map";
    currentRoute = routeString(p);
    closeModal();
    if (wasMap && p.name !== "map") { destroyMap(); }
    if (p.name === "map" && map) { destroyMap(); }
    var v = document.getElementById("view");
    clear(v);
    if (p.name === "home") { viewHome(v); }
    else if (p.name === "help") { viewHelp(v); }
    else if (p.name === "service") { viewService(v, p.key); }
    else if (p.name === "blog") { viewBlog(v); }
    else if (p.name === "map") { viewMap(v); }
    else if (p.name === "about") { viewAbout(v); }
    else { viewNotFound(v); }
    v.className = "";
    if (v.offsetWidth !== undefined) { void v.offsetWidth; }   // animatsiyani qayta ishga tushirish
    v.className = "view-enter";
    document.title = pageTitle(p) + " \u2014 Ochiq Muloqot";
    markNav();
    renderFooter();
    if (typeof window.scrollTo === "function") { try { window.scrollTo(0, 0); } catch (e) { /* e'tiborsiz */ } }
    // Skrinrider foydalanuvchisi yangi sahifaga ko'chirilishi uchun fokusni beramiz.
    if (!firstRender && v.focus) { try { v.focus({ preventScroll: true }); } catch (e) { v.focus(); } }
    firstRender = false;
  }
  var NAV = [["home", "home", "nav_home", "#/home"], ["help", "grid", "nav_help", "#/help"], ["service/legal", "legal", "nav_legal", "#/service/legal"],
    ["blog", "doc", "nav_blog", "#/blog"], ["map", "pin", "nav_map", "#/map"], ["about", "info", "nav_about", "#/about"]];
  function renderNav() {
    var nav = document.getElementById("nav");
    clear(nav);
    NAV.forEach(function (n) {
      var a = h("a", "nl"); a.href = n[3]; a.setAttribute("data-route", n[0]);
      add(a, icon(n[1]), h("span", "", t(n[2])));
      nav.appendChild(a);
    });
    var box = h("span", "langs"); box.id = "langs"; box.setAttribute("role", "group"); box.setAttribute("aria-label", t("lang_label"));
    LANGS.forEach(function (code) {
      var b = h("button", "", code.toUpperCase()); b.type = "button"; b.lang = code;
      b.setAttribute("aria-pressed", code === lang ? "true" : "false");
      b.addEventListener("click", function () { setLang(code); });
      box.appendChild(b);
    });
    nav.appendChild(box);
    var cta = privateAction(h("a", "cta"));
    cta.id = "bot-link";
    var two = h("span"); two.textContent = CFG.botUrl ? t("bot_connect") : t("contact_cta");
    add(cta, icon("telegram"), two, icon("arrow"));
    nav.appendChild(cta);
  }
  function markNav() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-route]"), function (a) {
      if (a.getAttribute("data-route") === currentRoute) { a.setAttribute("aria-current", "page"); }
      else { a.removeAttribute("aria-current"); }
    });
  }
  function renderStatic() {
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i]"), function (n) { n.textContent = t(n.getAttribute("data-i")); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i-aria]"), function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-i-aria"))); });
    var qe = document.getElementById("quick-exit");
    clear(qe);
    add(qe, icon("broom"), h("span", "", t("exit_cta")));
    qe.setAttribute("aria-label", t("quick_exit_aria"));
    renderNav();
  }
  function setLang(code) {
    if (LANGS.indexOf(code) < 0) { return; }
    lang = code;
    try { window.localStorage.setItem(LANG_KEY, code); } catch (e) { /* ruxsat yo'q */ }
    renderStatic();
    render(currentRoute);
  }

  document.getElementById("quick-exit").addEventListener("click", quickExit);
  // Esc: ochiq modal bo'lsa avval uni yopadi; aks holda tez chiqish
  // Esc bir marta bosilganda ogohlantiramiz, 3 soniya ichida ikkinchi marta
  // bosilsa chiqamiz. Shunday qilib <select> yopish yoki "bekor qilish" refleksi
  // foydalanuvchini tasodifan saytdan uchirib yubormaydi.
  var escArmed = 0;
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") { return; }
    if (isModalOpen()) { requestCloseModal(); return; }
    var now = Date.now();
    if (now - escArmed < 3000) { escArmed = 0; quickExit(); return; }
    escArmed = now;
    toast(t("exit_again"));
  });
  var toggle = document.getElementById("menu-toggle");
  toggle.addEventListener("click", function () {
    var nav = document.getElementById("nav");
    var open = nav.className.indexOf("open") < 0;
    nav.className = "nav" + (open ? " open" : "");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  window.addEventListener("hashchange", function () {
    var nav = document.getElementById("nav"); if (nav) { nav.className = "nav"; }
    toggle.setAttribute("aria-expanded", "false");
    render(window.location.hash);
  });

  // Sinov API si: faqat avtomatlashtirilgan test muhitida ochiladi.
  if (CFG.debug === true) {
    window.__ochiq = { setLang: setLang, getLang: function () { return lang; }, render: render,
      route: function () { return currentRoute; }, langs: LANGS,
      videoIds: Object.keys(DATA.videos) };
  }

  renderStatic();
  render(window.location.hash);
  runOneIdCallback();
})();
