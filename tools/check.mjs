#!/usr/bin/env node
/* Loyihani tekshirish: `npm run check`
 *
 * Nimani tekshiradi:
 *   1. content.js va config.js sintaksisi to'g'rimi
 *   2. uz / ru / en matnlari to'liq mos keladimi (hech bir kalit yetishmasin)
 *   3. har bir bo'limdagi video ID reyestrda bormi
 *   4. har bir ID YouTube formatiga mos keladimi (11 belgi)
 *   5. kerakli fayllar joyidami
 *
 * Internetga chiqmaydi — bir soniyada tugaydi.
 * Videolarning tirikligini tekshirish uchun: `npm run check:videos`
 */
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const RX = /^[A-Za-z0-9_-]{11}$/;
const problems = [];
const bad = (m) => problems.push(m);

// ---------------------------------------------------------- fayllar joyidami
const MUST = [
  "public/index.html", "public/css/app.css", "public/js/app.js",
  "public/js/config.js", "public/js/content.js",
  "public/vendor/leaflet/leaflet.js", "public/vendor/leaflet/leaflet.css",
  "public/vendor/leaflet/images/marker-icon.png",
  "public/assets/favicon.svg", "public/robots.txt", "render.yaml",
];
for (const f of MUST) {
  if (!existsSync(join(ROOT, f))) bad(`fayl yo'q: ${f}`);
}

// --------------------------------------------------------------- fayllarni o'qish
const sandbox = { window: {}, navigator: { language: "uz" } };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
for (const f of ["public/js/config.js", "public/js/content.js"]) {
  const p = join(ROOT, f);
  if (!existsSync(p)) continue;
  try {
    vm.runInContext(readFileSync(p, "utf8"), sandbox, { filename: f });
  } catch (e) {
    bad(`${f}: sintaksis xatosi — ${e.message}`);
  }
}
const DATA = sandbox.window.OM_CONTENT;
const CFG = sandbox.window.OM_CONFIG;
if (!DATA) bad("content.js window.OM_CONTENT ni o'rnatmadi");
if (!CFG) bad("config.js window.OM_CONFIG ni o'rnatmadi");

// app.js — faqat sintaksisi (brauzer API lari kerak, ishga tushirmaymiz)
try {
  new vm.Script(readFileSync(join(ROOT, "public/js/app.js"), "utf8"), { filename: "app.js" });
} catch (e) {
  bad(`app.js: sintaksis xatosi — ${e.message}`);
}

if (DATA) {
  const LANGS = ["uz", "ru", "en"];

  // --------------------------------------------------- 1) tillar to'liqligi
  for (const lc of LANGS) if (!DATA.langs?.[lc]) bad(`til yo'q: ${lc}`);
  if (LANGS.every((l) => DATA.langs?.[l])) {
    const base = Object.keys(DATA.langs.uz.ui);
    for (const lc of ["ru", "en"]) {
      const keys = new Set(Object.keys(DATA.langs[lc].ui));
      const miss = base.filter((k) => !keys.has(k));
      const extra = [...keys].filter((k) => !base.includes(k));
      if (miss.length) bad(`${lc}: ${miss.length} ta kalit yetishmaydi — ${miss.slice(0, 6).join(", ")}`);
      if (extra.length) bad(`${lc}: ${extra.length} ta ortiqcha kalit — ${extra.slice(0, 6).join(", ")}`);
      const empty = base.filter((k) => !String(DATA.langs[lc].ui[k] ?? "").trim());
      if (empty.length) bad(`${lc}: bo'sh matn — ${empty.slice(0, 6).join(", ")}`);
    }
    // xizmatlar soni va kalitlari mos bo'lsin
    const svcKeys = (lc) => DATA.langs[lc].portal.services.map((s) => s.key).join(",");
    for (const lc of ["ru", "en"]) {
      if (svcKeys(lc) !== svcKeys("uz")) bad(`${lc}: xizmatlar ro'yxati uz bilan mos emas`);
    }
  }

  // ------------------------------------------------------- 2) video reyestri
  const reg = DATA.videos || {};
  const regIds = Object.keys(reg);
  if (!regIds.length) bad("DATA.videos reyestri bo'sh");
  for (const id of regIds) {
    if (!RX.test(id)) bad(`yaroqsiz YouTube ID: "${id}"`);
    for (const lc of LANGS) {
      if (!String(reg[id]?.t?.[lc] ?? "").trim()) bad(`video ${id}: ${lc} sarlavhasi yo'q`);
    }
    if (!String(reg[id]?.ch ?? "").trim()) bad(`video ${id}: kanal nomi yo'q`);
  }

  // ------------------------------------- 3) bo'limlardagi ID lar reyestrdami
  const used = new Set();
  const want = (id, where) => {
    if (typeof id !== "string") return;
    used.add(id);
    if (!reg[id]) bad(`${where}: "${id}" reyestrda yo'q`);
  };
  for (const lc of LANGS) {
    const P = DATA.langs[lc]?.portal;
    if (!P) continue;
    for (const s of P.services || []) {
      (s.videos || []).forEach((v) => want(v, `${lc}/${s.key}/videos`));
      for (const it of s.items || []) if (it.video) want(it.video, `${lc}/${s.key}/items`);
    }
    for (const [page, ids] of Object.entries(P.page_videos || {})) {
      (ids || []).forEach((v) => want(v, `${lc}/page_videos/${page}`));
    }
    for (const g of P.extra_groups || []) (g.videos || []).forEach((v) => want(v, `${lc}/${g.key}`));
    // har bir menyuda video bo'lsin
    for (const page of ["home", "help", "blog", "map", "about"]) {
      if (!(P.page_videos || {})[page]?.length) bad(`${lc}: "${page}" menyusida video yo'q`);
    }
  }
  const orphan = regIds.filter((id) => !used.has(id));
  if (orphan.length) bad(`reyestrda bor, lekin hech qayerda ishlatilmagan: ${orphan.join(", ")}`);

  // --------------------------------------------------------------- hisobot
  console.log(`Tillar            : ${LANGS.join(", ")} (${Object.keys(DATA.langs.uz.ui).length} ta matn kaliti)`);
  console.log(`Xizmatlar         : ${DATA.langs.uz.portal.services.length} ta`);
  console.log(`Hududlar          : ${(DATA.regions || []).length} ta`);
  console.log(`Videolar          : ${regIds.length} ta reyestrda, ${used.size} tasi joylashtirilgan`);
}
if (CFG) {
  const warn = [];
  if (!CFG.botUrl) warn.push("botUrl bo'sh — menyudagi tugma \"Bog'lanish\" oynasini ochadi");
  if (!CFG.heroImage) warn.push("heroImage bo'sh — o'rnatilgan SVG chizma ko'rsatiladi");
  if (CFG.debug === true) bad("config.js: debug: true — saytni joylashtirishdan oldin false qiling");

  // Ariza manzili CSP da ruxsat etilganmi? Bu eng oson qilinadigan xato:
  // endpoint o'zgartiriladi, CSP esa esdan chiqadi. Natijada brauzer so'rovni
  // jimgina bloklaydi va sayt "aloqa xatosi" ko'rsatadi - sababi kodda ko'rinmaydi.
  const ep = String((CFG.forms && CFG.forms.endpoint) || "").trim();
  if (ep) {
    let host = "";
    try { host = new URL(ep).origin; } catch { bad(`config.js: forms.endpoint manzili noto'g'ri: ${ep}`); }
    if (host && !/^https:/.test(host)) {
      bad(`config.js: forms.endpoint https bo'lishi kerak (hozir: ${host})`);
    }
    if (host) {
      const html = readFileSync(join(ROOT, "public/index.html"), "utf8");
      // Avval CSP meta tegining content qiymatini ajratamiz. Shart: "connect-src"
      // so'zi fayldagi izohlarda ham uchraydi, shuning uchun to'g'ridan-to'g'ri
      // qidirsak izohdagi matnni CSP deb o'qib, noto'g'ri xato beradi.
      const meta = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]*)"/i);
      const m = meta && meta[1].match(/connect-src ([^;]+)/);
      if (!meta) bad("index.html: Content-Security-Policy meta tegi topilmadi");
      else if (!m) bad("index.html: CSP da connect-src topilmadi");
      else if (!m[1].trim().split(/\s+/).includes(host)) {
        bad(`index.html: CSP connect-src ga ${host} qo'shilmagan — brauzer arizani bloklaydi`);
      }
      console.log(`Ariza serveri     : ${ep}`);
    }
    const sla = Number(CFG.forms.slaHours) || 0;
    if (sla > 0) {
      console.log(`Va'da qilingan vaqt: ${sla} soat — rostdan ulgura olasizmi?`);
    }
  } else {
    warn.push("forms.endpoint bo'sh — ariza yuborilmaydi, foydalanuvchiga tayyor matn beriladi");
  }

  if (warn.length) console.log("Eslatma           : " + warn.join("; "));
}

console.log("");
if (problems.length) {
  console.error(`XATOLAR (${problems.length}):`);
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}
console.log("Hammasi joyida.");
