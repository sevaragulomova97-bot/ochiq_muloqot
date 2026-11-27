#!/usr/bin/env node
/* chat_id ni topish: `npm run chatid -- <TOKEN>`
 *
 * Telegram boti shaxsiy foydalanuvchiga username bo'yicha xabar yubora olmaydi -
 * unga raqamli chat_id kerak. U faqat siz botga bir marta yozganingizdan keyin
 * paydo bo'ladi.
 *
 * Tartib:
 *   1) Telegram'da @BotFather -> /newbot -> tokenni oling
 *   2) o'z botingizni ochib "Start" bosing (yoki biror narsa yozing)
 *   3) shu buyruqni ishga tushiring:  npm run chatid -- 1234567:AAE...
 *
 * Token buyruq tarixida qolmasligi uchun o'zgaruvchidan ham o'qiydi:
 *   TELEGRAM_BOT_TOKEN=... npm run chatid
 */
const token = (process.argv[2] || process.env.TELEGRAM_BOT_TOKEN || "").trim();

if (!token || !/^\d+:[\w-]{30,}$/.test(token)) {
  console.error("Token berilmadi yoki ko'rinishi noto'g'ri.\n");
  console.error("  npm run chatid -- 1234567890:AAE_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");
  console.error("  TELEGRAM_BOT_TOKEN=... npm run chatid\n");
  console.error("Tokenni Telegram'dagi @BotFather beradi.");
  process.exit(2);
}

const api = (process.env.TELEGRAM_API_BASE || "https://api.telegram.org").replace(/\/+$/, "");
let res;
try {
  res = await fetch(`${api}/bot${token}/getUpdates?limit=100`, { signal: AbortSignal.timeout(20000) });
} catch (e) {
  console.error("Telegram'ga ulanib bo'lmadi:", e.message);
  console.error("Internet yoki proksi sozlamasini tekshiring.");
  process.exit(2);
}

const data = await res.json().catch(() => null);
if (!res.ok || !data || data.ok !== true) {
  console.error(`Telegram xato qaytardi (${res.status}): ${(data && data.description) || "sabab yo'q"}`);
  if (res.status === 401) { console.error("Token noto'g'ri — @BotFather dan qayta oling."); }
  process.exit(1);
}

const seen = new Map();
for (const u of data.result || []) {
  const m = u.message || u.edited_message || u.channel_post || u.my_chat_member;
  const c = m && m.chat;
  if (c && !seen.has(c.id)) { seen.set(c.id, c); }
}

if (!seen.size) {
  console.log("Hali birorta xabar yo'q.\n");
  console.log("Telegram'da o'z botingizni ochib \"Start\" bosing (yoki \"salom\" deb yozing),");
  console.log("keyin shu buyruqni qaytadan ishga tushiring.\n");
  console.log("Eslatma: Telegram xabarlarni ~24 soat saqlaydi. Agar ancha oldin yozgan");
  console.log("bo'lsangiz, yana bir marta yozib ko'ring.");
  process.exit(1);
}

console.log("Topilgan chatlar:\n");
for (const c of seen.values()) {
  const kim = c.title || [c.first_name, c.last_name].filter(Boolean).join(" ") || "(nomsiz)";
  const user = c.username ? ` @${c.username}` : "";
  console.log(`  chat_id: ${String(c.id).padEnd(16)} ${c.type.padEnd(10)} ${kim}${user}`);
}
console.log("\nKerakli qatordan chat_id ni oling va Render'da");
console.log("Environment -> TELEGRAM_CHAT_ID ga qo'ying.");
