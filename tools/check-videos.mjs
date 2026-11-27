#!/usr/bin/env node
/* Video havolalarini tekshirish: `npm run check:videos`
 *
 * Reyestrdagi har bir YouTube ID uchun oembed so'rovi yuboradi.
 * 200  -> video tirik
 * 401/403 -> video bor, lekin joylashtirish cheklangan (havola baribir ishlaydi)
 * 404  -> video o'chirilgan: almashtirish kerak
 *
 * Internetga chiqadi. Oyiga bir marta ishga tushirish tavsiya etiladi.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(readFileSync(join(ROOT, "public/js/content.js"), "utf8"), sandbox);
const reg = sandbox.window.OM_CONTENT.videos || {};
const ids = Object.keys(reg);

console.log(`${ids.length} ta video tekshirilmoqda...\n`);
const dead = [], limited = [];

for (const id of ids) {
  const url = "https://www.youtube.com/oembed?url="
    + encodeURIComponent("https://www.youtube.com/watch?v=" + id) + "&format=json";
  let status = 0, title = "";
  try {
    const ctl = AbortSignal.timeout(20000);
    const res = await fetch(url, { signal: ctl });
    status = res.status;
    if (res.ok) { title = (await res.json()).title || ""; }
  } catch (e) {
    status = -1;
  }
  const mark = status === 200 ? "ok " : (status === 404 ? "YO'Q" : "? ");
  if (status === 404) dead.push(id);
  else if (status !== 200) limited.push(`${id} (${status})`);
  console.log(`  ${mark.padEnd(4)} ${id}  ${title.slice(0, 60) || reg[id].t.uz.slice(0, 60)}`);
}

console.log("");
// Agar hech bir so'rov o'tmagan bo'lsa — bu videolarning muammosi emas,
// balki tarmoq/proksi muammosi. Buni "hammasi joyida" deb ko'rsatmaymiz.
const reached = ids.length - limited.filter((x) => x.endsWith("(-1)")).length;
if (reached === 0) {
  console.error("Tarmoqqa chiqib bo'lmadi: birorta ham so'rov yuborilmadi.");
  console.error("Internetni (yoki proksi sozlamasini) tekshirib qayta urinib ko'ring.");
  process.exit(2);
}
if (limited.length) console.log(`Tekshirib bo'lmadi (${limited.length}): ${limited.join(", ")}`);
if (dead.length) {
  console.error(`O'CHIRILGAN VIDEOLAR (${dead.length}): ${dead.join(", ")}`);
  console.error("Ularni public/js/content.js dagi \"videos\" reyestridan almashtiring.");
  process.exit(1);
}
console.log(`Barcha videolar tirik (${reached}/${ids.length} tekshirildi).`);
