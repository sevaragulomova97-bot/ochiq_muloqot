#!/usr/bin/env node
/* Ochiq Muloqot - ariza qabul qiluvchi kichik server.
 *
 * Nima qiladi: saytdan kelgan arizani tekshiradi va Telegram orqali
 * administratorga yuboradi. Tashqi kutubxona ishlatilmaydi.
 *
 * NEGA SERVER KERAK: Telegram bot tokeni MAXFIY. Uni sayt kodiga yozsak,
 * istalgan odam brauzerda ko'rib, botni egallab oladi. Token faqat shu
 * serverda, Render'ning "Environment" bo'limida turadi.
 *
 * Kerakli muhit o'zgaruvchilari (Render -> Environment):
 *   TELEGRAM_BOT_TOKEN  - @BotFather bergan token
 *   TELEGRAM_CHAT_ID    - arizalar boradigan chat (tools/telegram-chatid.mjs beradi)
 *   ALLOWED_ORIGINS     - saytning manzillari, vergul bilan
 *
 * Ixtiyoriy:
 *   PORT                - Render o'zi beradi
 *   RATE_PER_IP         - bir IP uchun 10 daqiqada ruxsat etilgan ariza (standart 20)
 *   TELEGRAM_API_BASE   - sinov uchun (odatda tegilmaydi)
 *
 * MAXFIYLIK: arizaning mazmuni (ism, telefon, manzil, voqea bayoni) HECH QAYERGA
 * yozilmaydi - na faylga, na logga. Logda faqat vaqt, status va ariza turi qoladi.
 */
// Loyiha ESM ("type": "module"), shuning uchun import ishlatiladi.
import http from "node:http";

var PORT = Number(process.env.PORT) || 10000;
var TOKEN = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
var CHAT = (process.env.TELEGRAM_CHAT_ID || "").trim();
var API = (process.env.TELEGRAM_API_BASE || "https://api.telegram.org").replace(/\/+$/, "");
var ORIGINS = (process.env.ALLOWED_ORIGINS || "")
  .split(",").map(function (s) { return s.trim().replace(/\/+$/, ""); }).filter(Boolean);

var MAX_BODY = 16 * 1024;          // 16 KB dan katta so'rov o'qilmaydi
var WINDOW_MS = 10 * 60 * 1000;    // bir IP uchun oyna: 10 daqiqa
// MUHIM: O'zbekistonda mobil operatorlar bitta IP ni ko'p foydalanuvchiga beradi
// (NAT). Chegara past bo'lsa, haqiqiy murojaatchi "juda ko'p so'rov" deb to'siladi.
// Shuning uchun u ataylab keng olingan: spamni to'xtatadi, odamni to'xtatmaydi.
var PER_IP = Math.max(1, Number(process.env.RATE_PER_IP) || 20);
var GLOBAL_PER_MIN = 60;           // butun server uchun chegara

/* --- ruxsat etilgan qiymatlar: ro'yxatda yo'q narsa qabul qilinmaydi --- */
var KINDS = { legal: 1, course: 1, job: 1, medical: 1, child: 1, support: 1 };
var LANGS = { uz: 1, ru: 1, en: 1 };
var FIELDS = {
  name: 80, phone: 20, address: 160, topic: 120, desc: 1000,
  exp: 4, sector: 120, childAge: 4, course: 160, service: 160
};
var LABEL = {
  name: "Ism", phone: "Telefon", address: "Manzil", topic: "Mavzu",
  desc: "Bayoni", exp: "Tajriba (yil)", sector: "Soha", childAge: "Bola yoshi",
  course: "Kurs", service: "Xizmat"
};
var KIND_NAME = {
  legal: "Huquqiy maslahat", course: "Kasb-hunar kursi", job: "Ish bilan ta'minlash",
  medical: "Tibbiy yordam", child: "Bola himoyasi", support: "Ijtimoiy ko'mak"
};

/* --- oddiy, xotiradagi chastota chegarasi --- */
var hits = Object.create(null);
var globalHits = [];

function tooMany(ip) {
  var now = Date.now();
  globalHits = globalHits.filter(function (t) { return now - t < 60000; });
  if (globalHits.length >= GLOBAL_PER_MIN) { return true; }
  var list = (hits[ip] || []).filter(function (t) { return now - t < WINDOW_MS; });
  hits[ip] = list;
  if (list.length >= PER_IP) { return true; }
  list.push(now);
  globalHits.push(now);
  if (Object.keys(hits).length > 5000) { hits = Object.create(null); }  // xotira o'smasin
  return false;
}

function clientIp(req) {
  var f = req.headers["x-forwarded-for"];
  if (typeof f === "string" && f) { return f.split(",")[0].trim(); }
  return (req.socket && req.socket.remoteAddress) || "?";
}

function originAllowed(origin) {
  if (!origin) { return null; }                      // brauzersiz so'rov (curl) - CORS kerak emas
  var o = origin.replace(/\/+$/, "");
  return ORIGINS.indexOf(o) >= 0 ? o : false;
}

function cors(res, origin) {
  if (origin) { res.setHeader("Access-Control-Allow-Origin", origin); }
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");
}

// So'rov tanasini o'qimasdan javob bersak, Node ulanishni uzib tashlaydi va
// brauzer javobni o'qiy olmaydi ("aloqa xatosi" ko'rinadi). Shuning uchun
// har qanday erta javobdan OLDIN tanani oqizib tashlaymiz.
function drain(req) { try { req.resume(); } catch (e) { /* ahamiyatsiz */ } }

function send(res, code, obj) {
  var s = JSON.stringify(obj);
  res.writeHead(code, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(s),
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(s);
}

function readBody(req) {
  return new Promise(function (resolve, reject) {
    var chunks = [], size = 0, done = false;
    req.on("data", function (c) {
      if (done) { return; }
      size += c.length;
      if (size > MAX_BODY) {
        done = true;
        // Ulanishni shu yerda UZMAYMIZ: uzsak, brauzer 413 javobini o'qiy olmaydi
        // va foydalanuvchiga "aloqa xatosi" ko'rinadi. Faqat o'qishni to'xtatamiz,
        // javob yozilgandan keyin javob beruvchi tomon ulanishni yopadi.
        req.pause();
        reject(new Error("too_large"));
        return;
      }
      chunks.push(c);
    });
    req.on("end", function () { if (!done) { done = true; resolve(Buffer.concat(chunks).toString("utf8")); } });
    req.on("error", function (e) { if (!done) { done = true; reject(e); } });
  });
}

/* --- arizani tekshirish. Xato bo'lsa sabab qaytadi, ma'lumot qaytmaydi. --- */
function validate(p) {
  if (!p || typeof p !== "object") { return "shakl noto'g'ri"; }
  if (typeof p.website === "string" && p.website.trim() !== "") { return "bot"; }  // tuzoq
  if (p.consent !== true) { return "rozilik yo'q"; }
  if (!KINDS[p.kind]) { return "ariza turi noto'g'ri"; }
  if (p.lang != null && !LANGS[p.lang]) { return "til noto'g'ri"; }
  if (!p.values || typeof p.values !== "object") { return "maydonlar yo'q"; }

  var out = {}, n = 0;
  var keys = Object.keys(p.values);
  if (keys.length > 20) { return "maydon juda ko'p"; }
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    if (!FIELDS[k]) { continue; }                                  // tanimagan maydon tashlanadi
    var v = p.values[k];
    if (typeof v === "number") { v = String(v); }
    if (typeof v !== "string") { continue; }
    v = v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();
    if (!v) { continue; }
    if (v.length > FIELDS[k]) { v = v.slice(0, FIELDS[k]); }
    out[k] = v; n++;
  }
  if (!n) { return "maydonlar bo'sh"; }
  if (!out.name || out.name.length < 3) { return "ism yo'q"; }
  if (!out.phone || out.phone.replace(/\D/g, "").length < 9) { return "telefon yo'q"; }

  var subject = typeof p.subject === "string" ? p.subject.slice(0, 160).trim() : "";
  return { kind: p.kind, lang: LANGS[p.lang] ? p.lang : "uz", subject: subject, values: out };
}

function message(a) {
  var lines = [];
  lines.push("YANGI ARIZA — Ochiq Muloqot");
  lines.push("");
  lines.push("Turi: " + (KIND_NAME[a.kind] || a.kind));
  if (a.subject) { lines.push("Mavzu: " + a.subject); }
  lines.push("Til: " + a.lang);
  lines.push("Vaqt: " + new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC");
  lines.push("");
  Object.keys(FIELDS).forEach(function (k) {
    if (a.values[k]) { lines.push(LABEL[k] + ": " + a.values[k]); }
  });
  lines.push("");
  lines.push("Qo'ng'iroq qiling: " + a.values.phone);
  return lines.join("\n");
}

function toTelegram(text) {
  // parse_mode berilmaydi: matn oddiy matn sifatida ketadi, shuning uchun
  // foydalanuvchi yozgan belgilar hech qanday formatlashni buzmaydi.
  return fetch(API + "/bot" + TOKEN + "/sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: CHAT, text: text, disable_web_page_preview: true }),
    signal: AbortSignal.timeout(15000)
  }).then(function (r) {
    return r.text().then(function (body) {
      if (!r.ok) {
        var why = "";
        try { why = (JSON.parse(body) || {}).description || ""; } catch (e) { why = ""; }
        throw new Error("telegram " + r.status + (why ? ": " + why : ""));
      }
      return true;
    });
  });
}

var server = http.createServer(function (req, res) {
  var origin = originAllowed(req.headers.origin);
  var url = String(req.url || "/").split("?")[0];

  if (req.method === "OPTIONS") {
    if (origin === false) { send(res, 403, { ok: false }); return; }
    cors(res, origin);
    res.writeHead(204); res.end(); return;
  }

  if (req.method === "GET" && (url === "/" || url === "/health")) {
    // Sayt ariza oynasi ochilganda shu manzilga "uyg'on" so'rovi yuboradi.
    // CORS sarlavhasi bo'lmasa, brauzer javobni o'qiy olmaydi va foydalanuvchining
    // konsolida keraksiz xato qoladi - shuning uchun uni ham qo'shamiz.
    if (origin) { cors(res, origin); }
    send(res, 200, {
      ok: true,
      sozlangan: !!(TOKEN && CHAT),          // token/chat qo'yilganmi
      originlar: ORIGINS.length
    });
    return;
  }

  if (req.method !== "POST" || url !== "/ariza") { drain(req); send(res, 404, { ok: false }); return; }

  if (origin === false) {
    console.log(new Date().toISOString(), "403 origin rad etildi");
    drain(req);
    send(res, 403, { ok: false, xato: "origin ruxsat etilmagan" });
    return;
  }
  cors(res, origin);

  if (!TOKEN || !CHAT) {
    console.log(new Date().toISOString(), "503 token yoki chat_id qo'yilmagan");
    drain(req);
    send(res, 503, { ok: false, xato: "server sozlanmagan" });
    return;
  }

  var ip = clientIp(req);
  if (tooMany(ip)) {
    console.log(new Date().toISOString(), "429 chegara");
    drain(req);
    send(res, 429, { ok: false, xato: "juda ko'p so'rov" });
    return;
  }

  readBody(req).then(function (raw) {
    var p;
    try { p = JSON.parse(raw); } catch (e) { send(res, 400, { ok: false, xato: "json" }); return; }
    var a = validate(p);
    if (typeof a === "string") {
      console.log(new Date().toISOString(), "400 tekshiruv:", a);
      if (a === "bot") { send(res, 200, { ok: true }); return; }   // botga "ok" deymiz, lekin yubormaymiz
      send(res, 400, { ok: false, xato: a });
      return;
    }
    return toTelegram(message(a)).then(function () {
      console.log(new Date().toISOString(), "200 yuborildi, turi:", a.kind);
      send(res, 200, { ok: true });
    }).catch(function (e) {
      console.error(new Date().toISOString(), "502", e.message);
      send(res, 502, { ok: false, xato: "telegram" });
    });
  }).catch(function (e) {
    if (e && e.message === "too_large") {
      // Javob yetib borgandan keyingina ulanishni yopamiz.
      res.on("finish", function () { req.destroy(); });
      res.setHeader("Connection", "close");
      send(res, 413, { ok: false, xato: "juda katta" });
      return;
    }
    send(res, 400, { ok: false, xato: "o'qilmadi" });
  });
});

server.listen(PORT, function () {
  console.log("Ariza serveri: port " + PORT
    + " | token: " + (TOKEN ? "bor" : "YO'Q")
    + " | chat_id: " + (CHAT ? "bor" : "YO'Q")
    + " | originlar: " + (ORIGINS.join(" ") || "YO'Q"));
});
