# Ochiq Muloqot

Zo'ravonlik, tazyiq, ruhiy bosim va hayotdagi qiyinchiliklarga duch kelgan
odamlar uchun **huquqiy, psixologik va ijtimoiy yordam platformasi**.
Loyiha ayollar va erkaklar uchun bir xil darajada mo'ljallangan.

Sayt **uz / ru / en** tillarida, server talab qilmaydi — oddiy statik fayllar.

---

## Tez boshlash (5 daqiqa)

### 1-qadam. GitHub'ga yuklash

```bash
git init
git add .
git commit -m "Ochiq Muloqot sayti"
git branch -M main
git remote add origin https://github.com/FOYDALANUVCHI/ochiq-muloqot.git
git push -u origin main
```

### 2-qadam. Render'ga ulash

1. [render.com](https://render.com) ga kiring → **New +** → **Blueprint**
2. GitHub omboringizni tanlang → **Apply**

Render `render.yaml` ni o'zi o'qiydi: xavfsizlik sarlavhalari, kesh va
`public/` papkasi avtomatik sozlanadi.

**Yoki qo'lda:** New + → **Static Site** → omborni tanlang →

| Maydon | Qiymat |
| --- | --- |
| Build Command | *(bo'sh qoldiring)* |
| Publish Directory | `public` |

### 3-qadam. Sozlash

`public/js/config.js` faylini oching va to'ldiring — **boshqa hech qayerga
tegish shart emas**:

```js
mainPhone: "+998 94 586 06 52",   // bosh sahifadagi katta raqam
botUrl:    "https://t.me/sizning_botingiz",   // "Telegram bot ga ulanish" tugmasi
social: { telegram: "...", youtube: "..." },  // footer belgilari
```

O'zgartirib `git push` qilsangiz, Render saytni o'zi yangilaydi.

---

## Bosh sahifadagi tasvir

Hozir **adolat tarozisi** turibdi — `public/assets/hero.png`, foni shaffof
PNG (585 × 618 px, ~32 KB). U `public/js/config.js` da ulangan:

```js
heroImage: "assets/hero.png",
```

Boshqa suratga almashtirish uchun faylni `public/assets/` ga tashlang va shu
qatordagi nomni o'zgartiring. **Foni shaffof PNG** eng yaxshi natija beradi:
surat binafsha fonga quyilgandek joylashadi. Soya qo'shish shart emas — CSS
uni avtomatik qo'yadi.

Surat bo'lmasa yoki yuklanmasa sayt buzilmaydi: o'rnini o'rnatilgan SVG
chizma (xuddi shu tarozi, sayt ranglarida) egallaydi. Sinash uchun
`heroImage: ""` qilib qo'ying. Batafsil: `public/assets/README.md`.

> Boshqa odamlarning surati yoki mualliflik huquqi himoyalangan rasmni
> ruxsatsiz joylamang.

---

## GitHub Pages (ixtiyoriy, sinov uchun)

Sayt `public/` papkada turadi, GitHub Pages esa ombor ildizini beradi.
Shu sababli ildizda kichik `index.html` bor — u foydalanuvchini darhol
`public/` ga o'tkazadi (`location.replace`, tarixda iz qoldirmaydi).
`.nojekyll` fayli Jekyll'ning README'ni sayt sifatida chiqarishini to'xtatadi.

Manzil: `https://FOYDALANUVCHI.github.io/OMBOR/`

> Pages — faqat tez sinov uchun. **Asosiy joylashtirish — Render**:
> u `render.yaml` dagi xavfsizlik sarlavhalarini (CSP, `X-Frame-Options`,
> `Referrer-Policy`, `X-Robots-Tag`) qo'yadi, Pages esa qo'ymaydi.

## Loyiha tuzilishi

```
ochiq-muloqot/
├── public/                  ← Render shu papkani beradi
│   ├── index.html           sahifa karkasi + JS o'chiq bo'lgandagi zaxira
│   ├── css/app.css          barcha uslublar
│   ├── js/
│   │   ├── config.js        ★ SOZLAMALAR — odatda faqat shuni tahrirlaysiz
│   │   ├── content.js       ★ BARCHA MATNLAR (uz/ru/en) + video reyestri
│   │   └── app.js           dastur mantig'i
│   ├── assets/              favicon, hero.png (siz qo'shasiz)
│   ├── vendor/leaflet/      xarita kutubxonasi (loyiha ichida)
│   └── robots.txt
├── server/
│   └── index.js             ariza qabul qilib Telegram'ga uzatuvchi server
├── tools/
│   ├── serve.mjs            mahalliy server (npm start)
│   ├── check.mjs            loyihani tekshirish (npm run check)
│   ├── check-videos.mjs     video havolalari tirikmi (npm run check:videos)
│   └── telegram-chatid.mjs  chat_id ni topish (npm run chatid)
├── index.html               GitHub Pages uchun o'tkazuvchi sahifa
├── render.yaml              Render sozlamasi (sayt + ariza serveri)
└── package.json
```

## Mahalliy ishga tushirish

```bash
npm start
```

→ http://localhost:8080 . Hech qanday `npm install` kerak emas — tashqi
kutubxonalar yo'q.

Tekshiruv:

```bash
npm run check
```

Tillar to'liqligi, video reyestri va fayllar joyidaligini bir soniyada
tekshiradi. **Har bir o'zgarishdan keyin ishga tushiring.**

---

## Matnlarni tahrirlash

Barcha matn `public/js/content.js` da. Uch til bir xil tuzilishga ega:

```js
langs: {
  uz: { ui: {...}, law: {...}, portal: {...} },
  ru: { ... },
  en: { ... }
}
```

Bitta tilga kalit qo'shsangiz, qolgan ikkitasiga ham qo'shing —
`npm run check` yetishmaydiganini aytadi.

### Video qo'shish

1. `videos` reyestriga yozing:

```js
"VIDEOID11XY": {
  "ch": "Kanal nomi",
  "vlang": "uz",
  "official": false,          // rasmiy davlat manbasi bo'lsa true
  "t": { "uz": "...", "ru": "...", "en": "..." }
}
```

2. Kerakli bo'limga ID ni qo'shing — masalan `portal.page_videos.blog`
   yoki biror xizmatning `videos` ro'yxatiga (uchala tilda ham).

3. `npm run check:videos` — havola tirikligini tekshiradi.

Hozir saytda **42 ta tekshirilgan video** bor: Oliy Majlis, Adliya vazirligi,
my.gov.uz, Kun.uz, yuridik va psixologiya kanallari.

---

## Xavfsizlik va maxfiylik

Bu sayt zo'ravonlik qurbonlari uchun. Quyidagilar **ataylab** shunday
qilingan — o'zgartirishdan oldin oqibatini o'ylang:

| Qaror | Sabab |
| --- | --- |
| `robots.txt` — indekslash taqiqlangan | Sayt qidiruvda chiqmasligi kerak |
| `Referrer-Policy: no-referrer` | Tashqi saytlar qayerdan kelganini bilmasin |
| **Tezkor chiqish** tugmasi | Sahifani darhol Google'ga almashtiradi, brauzer tarixida iz qoldirmaydi, barcha saqlangan ma'lumotni o'chiradi |
| GPS koordinatasi ~100 m gacha yaxlitlanadi | Aniq joylashuv uchinchi tomonga yuborilmaydi |
| Leaflet loyiha ichida | CDN foydalanuvchining IP manzilini ko'rmaydi |
| YouTube rasmlari faqat so'ralganda yuklanadi | Sahifa ochilishi bilan YouTube'ga so'rov ketmaydi |
| Service worker / PWA yo'q | Qurilmada kesh qolmasligi uchun |

**CSP (Content-Security-Policy)** `public/index.html` ning boshida.
Agar tashqi xizmat ulasangiz (masalan ariza qabul qiluvchi server),
uning hostini `connect-src` qatoriga qo'shing — aks holda brauzer
so'rovni bloklaydi va sabab kodda ko'rinmaydi.

### Esc tugmasi

Bir marta bosilganda ogohlantiradi, **3 soniya ichida ikkinchi marta**
bosilganda chiqaradi. Shunday qilib ro'yxat yopish yoki "bekor qilish"
refleksi foydalanuvchini tasodifan saytdan uchirib yubormaydi.

---

## Ariza shakllari — Telegram'ga yuborish

Arizalar `server/index.js` orqali **Telegram'ga** boradi. Sxema:

```
sayt (public/)  --POST-->  ariza serveri (server/)  --Bot API-->  sizning Telegram'ingiz
```

Nega server kerak: Telegram bot tokeni maxfiy. Uni sayt kodiga yozsak, istalgan
odam brauzerda ko'rib botni egallab oladi. Token faqat serverda, Render'ning
"Environment" bo'limida turadi va hech qachon brauzerga tushmaydi.

### Sozlash (bir marta, ~5 daqiqa)

**1-qadam. Bot yaratish**

Telegram'da [@BotFather](https://t.me/BotFather) ni ochib `/newbot` yozing.
Nom va username bering — oxirida token beradi:

```
1234567890:AAE_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

> Bu token — parol. Hech kimga bermang, hech qayerga joylamang. Oshkor bo'lsa,
> @BotFather da `/revoke` qilib yangisini oling.

**2-qadam. chat_id ni olish**

Bot shaxsiy foydalanuvchiga username bo'yicha xabar yubora **olmaydi** — unga
raqamli `chat_id` kerak, va u faqat siz botga yozganingizdan keyin paydo bo'ladi.

1. O'z botingizni Telegram'da ochib **Start** bosing
2. Keyin:

```bash
npm run chatid -- 1234567890:AAE_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Chiqqan `chat_id` ni oling. Agar "Hali birorta xabar yo'q" desa, botga yana
yozib ko'ring: Telegram xabarlarni ~24 soat saqlaydi.

**3-qadam. Render'da qiymatlarni qo'yish**

Blueprint'ni Apply qilganda Render ikkita qiymatni so'raydi. Keyinroq
o'zgartirish uchun: `ochiq-muloqot-api` → **Environment**.

| Kalit | Qiymat |
| --- | --- |
| `TELEGRAM_BOT_TOKEN` | @BotFather bergan token |
| `TELEGRAM_CHAT_ID` | `npm run chatid` chiqargan raqam |

`ALLOWED_ORIGINS` va `RATE_PER_IP` `render.yaml` da allaqachon yozilgan.

### Agar token qo'yilmasa

Server `503` qaytaradi, sayt esa foydalanuvchiga **tayyor ariza matnini**
ko'rsatadi va 102 / 112 / 1146 tugmalarini beradi. Ya'ni sozlanmagan holatda
ham hech narsa yo'qolmaydi va hech qachon yolg'on "qabul qilindi" deyilmaydi.

### Server nimalardan himoyalangan

| Himoya | Qanday |
| --- | --- |
| Begona sayt sizning botingizga xabar yuborishi | `ALLOWED_ORIGINS` — boshqa manzildan kelgan so'rov `403` |
| Bot va spam | yashirin maydon (honeypot) + bir IP uchun 10 daqiqada 20 ariza |
| Katta so'rov bilan serverni to'ldirish | tana 16 KB dan oshsa `413` |
| Noto'g'ri yoki ortiqcha ma'lumot | faqat ro'yxatdagi maydonlar qabul qilinadi, uzunligi qirqiladi |
| Telegram formatlashining buzilishi | xabar oddiy matn sifatida yuboriladi (`parse_mode` yo'q) |
| **Shaxsiy ma'lumotning logga tushishi** | logda faqat vaqt, status va ariza turi. Ism, telefon, manzil, bayon **hech qayerga yozilmaydi** |

### Bepul reja: kutish masalasi

Render'ning bepul serveri ~15 daqiqa harakatsizlikdan keyin uxlaydi, uyg'onishi
~1 daqiqa olishi mumkin. Shuning uchun:

- foydalanuvchi ariza oynasini ochganda sayt serverni oldindan turtadi (`/health`),
  shakl to'ldirilgunicha u uyg'onib bo'ladi
- 45 soniyada javob kelmasa, sayt tayyor ariza matni va telefonlarni beradi

Kutish butunlay yo'q bo'lishini xohlasangiz, Render'da pullik rejaga o'tkazing.

### Maxfiylik haqida ogohlantirish

Ariza qabul qilish yoqilgandan keyin siz **shaxsga doir ma'lumotlar operatori**
bo'lasiz: ariza matni Render serveri (chet elda) va Telegram serverlari orqali
o'tadi. Zo'ravonlik qurbonining ismi, manzili va voqea bayoni eng nozik
ma'lumot toifasiga kiradi.

O'zbekiston qonunchiligi bu sohada o'zgarib turadi (2026-yil martdagi
tahrir talablarni yumshatdi, lekin ayrim toifalar hamon mamlakat ichida
saqlanishi shart). **Yurist bilan tekshiring** va kerak bo'lsa bazani davlat
reyestrida ro'yxatdan o'tkazing.

Ariza qabul qilishni butunlay o'chirish uchun `config.js` da:

```js
forms: { endpoint: "", slaHours: 0 },
```

Shundan keyin sayt faqat yo'naltiradi — hech qanday ma'lumot yig'ilmaydi.

### O'z serveringizni ulash

Boshqa qabul qiluvchi ulamoqchi bo'lsangiz:

1. `config.js` → `forms.endpoint: "https://api.example.com/ariza"`
2. `index.html` → CSP ning `connect-src` qatoriga `https://api.example.com`
3. `npm run check` — ikkisi mos kelmasa xato beradi

Server `POST` qabul qiladi:

```json
{ "kind":"legal", "subject":"...", "lang":"uz",
  "values":{...}, "consent":true, "website":"", "ts":1760000000000 }
```

`website` maydoni bot tuzog'i: bo'sh bo'lmasa so'rovni rad eting.

### Mahalliy sinov

```bash
TELEGRAM_BOT_TOKEN=... TELEGRAM_CHAT_ID=... ALLOWED_ORIGINS=http://localhost:8080 npm run api
```

Boshqa oynada `npm start`. Server `http://localhost:10000` da turadi —
sinash uchun `config.js` dagi `endpoint` ni vaqtincha o'zgartiring
(va CSP ni ham; `npm run check` eslatib turadi).

## Mas'uliyatdan voz kechish

Sayt umumiy ma'lumot beradi va mutaxassis maslahatining o'rnini bosmaydi.
Qonun moddalari va murojaat tartiblari o'zgarishi mumkin — rasmiy matnni
[lex.uz](https://lex.uz) da tekshiring.

**Hayot xavf ostida bo'lsa — 102 yoki 112.**

---

## Litsenziya

MIT — `LICENSE` fayliga qarang.
Leaflet 1.9.4 — BSD-2-Clause (`public/vendor/leaflet/LICENSE`).
