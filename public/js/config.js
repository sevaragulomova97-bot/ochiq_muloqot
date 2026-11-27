/* Ochiq Muloqot - saytni ishga tushirish sozlamalari.
 * Faqat shu faylni tahrirlang: kod faylini (app.js) o'zgartirish shart emas.
 * Har bir o'zgarishdan keyin saytni yangilash (Ctrl+F5) kifoya.
 */
window.OM_CONFIG = {

  /* --- Asosiy aloqa --------------------------------------------------- */
  // Sahifaning yuqorisida katta harflarda ko'rinadigan raqam.
  // Bo'sh qoldirsangiz, o'rniga 1146 ishonch telefoni tugmasi chiqadi.
  mainPhone: "+998 94 586 06 52",

  // Shoshilinch raqamlar (pastdagi qatorda va ariza natijasida ko'rinadi).
  numbers: ["1146", "112", "102", "103"],

  /* --- Telegram bot --------------------------------------------------- */
  // Menyudagi "Telegram bot ga ulanish" tugmasi shu manzilga olib boradi.
  // Bo'sh bo'lsa, tugma o'rniga "Bog'lanish" oynasi ochiladi (raqamlar bilan).
  // Masalan: "https://t.me/ochiq_muloqot_bot"
  botUrl: "https://t.me/Kumushtilavoldiyeva",

  /* --- Ijtimoiy tarmoqlar (footer) ------------------------------------ */
  // Faqat https:// bilan boshlangan manzillar ko'rsatiladi; bo'shlari yashiriladi.
  social: {
    telegram: "https://t.me/Kumushtilavoldiyeva",
    youtube: "",
    facebook: "",
    instagram: ""
  },

  /* --- Hero (bosh sahifa) surati -------------------------------------- */
  // Hozir: adolat tarozisi surati (fon shaffof qilingan PNG, 32 KB).
  //
  // BOSHQA SURAT QO'YISH: faylni `public/assets/` ga tashlang va nomini
  // shu yerda yozing. Eng yaxshi natija - foni shaffof PNG.
  // Tavsiya etilgan o'lcham: eni 600-860 px, hajmi 400 KB gacha.
  //
  // Bo'sh qoldirsangiz yoki surat yuklanmasa, o'rnini o'rnatilgan SVG
  // chizma (xuddi shu tarozi) egallaydi - sayt baribir to'liq ko'rinadi.
  heroImage: "assets/hero.png",

  /* --- "Tezkor chiqish" tugmasi --------------------------------------- */
  // Tugma bosilganda sahifa shu manzilga almashtiriladi va tarixda iz qolmaydi.
  exitUrl: "https://www.google.com",

  /* --- Ariza shakllari ------------------------------------------------ */
  // Arizalar shu manzilga yuboriladi. Manzil `server/` papkadagi kichik
  // server - u arizani tekshirib, Telegram orqali administratorga tashlaydi.
  // Render'da xizmat nomi "ochiq-muloqot-api" bo'lsa, manzil shunday chiqadi.
  //
  // DIQQAT: bu manzilni o'zgartirsangiz, index.html dagi CSP ning connect-src
  // qatoriga ham yangi hostni qo'shing - aks holda brauzer so'rovni bloklaydi
  // va sabab kodda ko'rinmaydi.
  //
  // endpoint ni BO'SH qoldirsangiz, sayt arizani yubormaydi va "yuborilmadi"
  // deb ochiq aytadi: foydalanuvchiga tayyor matn beriladi. Hech narsa
  // yo'qolmaydi va hech qachon yolg'on "qabul qilindi" deyilmaydi.
  //
  // slaHours - foydalanuvchiga beriladigan VA'DA: "{h} soat ichida bog'lanishadi".
  // Faqat rostdan ham ulgura oladigan raqamni yozing. 0 qilsangiz, va'da
  // berilmaydi, shunchaki "Arizangiz qabul qilindi" deyiladi.
  forms: {
    endpoint: "https://ochiq-muloqot-api.onrender.com/ariza",
    slaHours: 24
  },

  /* --- OneID (davlat SSO) --------------------------------------------- */
  // Hozircha o'chiq. Yoqish uchun enabled: true va qolgan maydonlarni to'ldiring.
  // client_secret HECH QACHON bu faylga yozilmaydi - u faqat backendda bo'ladi.
  oneId: {
    enabled: false,
    clientId: "",
    redirectUri: "",
    scope: "",
    authEndpoint: "https://sso.egov.uz/sso/oauth/Authorization.do",
    backendEndpoint: ""
  },

  /* --- Ishlab chiqish ------------------------------------------------- */
  // true bo'lsa window.__ochiq sinov API si ochiladi. Saytni joylashtirishdan
  // oldin false qoldiring.
  debug: false
};
