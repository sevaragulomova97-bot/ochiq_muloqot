/* Ochiq Muloqot - sayt matnlari (uz / ru / en).
 * Bu fayl saytning YAGONA matn manbasi. Tahrirlash uchun shu faylni oching.
 * `videos` - YouTube videolari reyestri: har bir ID youtube.com/oembed orqali
 * tekshirilgan. Yangi video qo'shsangiz, ID ni ham shu reyestrga yozing.
 * Tekshirish: npm run check
 */
window.OM_CONTENT = {
 "langs": {
  "uz": {
   "ui": {
    "nav_main_aria": "Asosiy menyu",
    "nav_map": "Xarita",
    "footer_note": "Bu sahifa umumiy ma'lumot beradi va mutaxassis maslahatining o'rnini bosmaydi.",
    "quick_exit_aria": "Sahifadan tez chiqish",
    "lang_label": "Til",
    "home": "Bosh sahifa",
    "back_home": "Bosh sahifaga qaytish",
    "map_title": "Eng yaqin ichki ishlar organlari",
    "privacy_label": "Maxfiylik haqida:",
    "map_privacy": "joylashuvingiz bizning serverga yuborilmaydi va saqlanmaydi. Yaqin atrofdagi IIB larni topish uchun taxminiy koordinata (taxminan 100 m aniqlikda) ochiq xarita xizmatiga (OpenStreetMap / Overpass), yo'nalish chizilganda esa OSRM ga yuboriladi. Telefoningizni boshqa odam ishlatsa, brauzer tarixini ko'rishi mumkin: kerak bo'lsa \"Tez chiqish\" tugmasidan foydalaning.",
    "btn_locate": "Joylashuvimni aniqlash (GPS)",
    "btn_clear": "Tozalash",
    "mode_label": "Yo'nalish turi (Google Maps uchun)",
    "mode_driving": "Mashinada",
    "mode_walking": "Piyoda",
    "mode_transit": "Transport",
    "map_aria": "Xarita",
    "results_aria": "Eng yaqin IIB lar",
    "map_footnote": "Xarita ma'lumotlari OpenStreetMap ishtirokchilari tomonidan kiritilgan va to'liq bo'lmasligi mumkin. Masofa to'g'ri chiziqda hisoblangan. Shubha bo'lsa, 102 ga qo'ng'iroq qiling.",
    "status_initial": "GPS ni yoqing yoki joyni xaritadan tanlang.",
    "locating": "Joylashuv aniqlanmoqda...",
    "err_insecure": "GPS faqat HTTPS (xavfsiz ulanish) orqali ishlaydi. Joyni xaritadan tanlang.",
    "err_nogeo": "Brauzeringiz GPS ni qo'llamaydi. Joyni xaritadan tanlang.",
    "err_default": "Joylashuvni aniqlab bo'lmadi. Joyni xaritadan tanlang.",
    "err_denied": "GPS ruxsati berilmadi. Brauzer sozlamasidan ruxsat bering yoki joyni xaritadan tanlang.",
    "err_timeout": "GPS javob bermadi (vaqt tugadi). Qayta urinib ko'ring yoki joyni xaritadan tanlang.",
    "you_are_here": "Siz shu yerdasiz",
    "searching": "Yaqin atrofdagi IIB lar qidirilmoqda...",
    "err_overpass": "Xarita xizmatiga ulanib bo'lmadi. Internetni tekshirib qayta urinib ko'ring yoki 102 ga qo'ng'iroq qiling.",
    "none_found": "30 km ichida xaritada IIB topilmadi (ma'lumot to'liq bo'lmasligi mumkin). 102 ga qo'ng'iroq qiling.",
    "pick_hint": "Xaritada o'zingiz turgan joyni bosing.",
    "pick_active": "Xaritada joyni bosing...",
    "pick_btn": "Joyni xaritadan tanlash",
    "none_short": "IIB topilmadi. 102 ga qo'ng'iroq qiling.",
    "found": "Eng yaqin {n} ta IIB topildi. Yo'nalish uchun tugmani bosing.",
    "unnamed": "Ichki ishlar organi (nomi ko'rsatilmagan)",
    "approx_km": "Taxminan {d} km (to'g'ri chiziqda)",
    "route_btn": "Yo'lni xaritada ko'rsat",
    "gmaps_btn": "Google Maps'da yo'nalish",
    "call": "Qo'ng'iroq: {phone}",
    "routing": "Yo'l hisoblanmoqda...",
    "route_ok": "Mashinada taxminan {km} km, {min} daqiqa. Aniq yo'nalish uchun Google Maps tugmasidan foydalaning.",
    "route_fail": "Yo'lni chizib bo'lmadi. Google Maps tugmasidan foydalaning.",
    "skip_link": "Asosiy mazmunga o'tish",
    "nav_home": "Bosh sahifa",
    "nav_help": "Yordam turlari",
    "nav_about": "Biz haqimizda",
    "tagline": "Siz yolg'iz emassiz!",
    "about_title": "Loyiha haqida",
    "map_load_fail": "Xarita kutubxonasini yuklab bo'lmadi. Internetni tekshiring.",
    "footer_tagline": "Yordam - yangi imkoniyatdir!",
    "nav_legal": "Huquqiy maslahat",
    "nav_blog": "Blog",
    "menu_btn": "Menyu",
    "bot_connect": "Telegram botga ulanish",
    "hero_title2": "Ochiq Muloqot — barchaga yordam!",
    "hero_lead2": "Zo'ravonlik, tazyiq, ruhiy bosim, huquqiy muammolar va hayotdagi qiyinchiliklarda biz siz bilanmiz.",
    "audience": "Bu loyiha ayollar va erkaklar uchun bir xil darajada mo'ljallangan.",
    "private_btn2": "Maxfiy murojaat qilish",
    "listen": "Sizni tinglashga doim tayyormiz!",
    "together": "Birga yengamiz!",
    "services_title2": "Yordam xizmatlari",
    "back_help": "Yordam turlariga qaytish",
    "what_label": "Nima bu:",
    "where_label": "Qayerga murojaat qilish:",
    "video_privacy": "YouTube ko'rish tarixingizda saqlanadi: xavfsizlik uchun brauzerning maxfiy (incognito) rejimidan foydalaning. Videolar uchinchi tomon kanallariga tegishli: mazmunini o'zingiz tekshiring.",
    "apply_note": "«Ariza berish» tugmasi ariza shaklini ochadi. Shakl ma'lumotni faqat ariza qabul qiluvchi server ulangan bo'lsagina yuboradi; aks holda tayyor matn beriladi va uni o'zingiz topshirasiz.",
    "anon_chat": "Anonim chat (Telegram bot)",
    "anon_note": "Bot professional psixolog emas: u ma'lumot beradi va mutaxassisga yo'naltiradi.",
    "blog_title": "Blog: foydali maqolalar",
    "footer_contacts": "Aloqa",
    "footer_numbers": "Ishonch telefonlari",
    "sos_btn": "SOS: yordam kerak",
    "sos_title": "Shoshilinch yordam (SOS)",
    "sos_disclaimer": "MUHIM: bu tugma politsiyaga avtomatik signal YUBORMAYDI. Hozir 102 yoki 112 ga qo'ng'iroq qiling, so'ng joylashuvingizni quyidagi havola orqali yuboring.",
    "sos_share": "Joylashuvni yuborish:",
    "sos_msg": "Menga yordam kerak! Mening joylashuvim: {link}",
    "sos_copy": "Havolani nusxalash",
    "sos_locating": "SOS: joylashuv aniqlanmoqda...",
    "sos_no_location": "Joylashuvni aniqlab bo'lmadi. Baribir 102 yoki 112 ga qo'ng'iroq qiling.",
    "sos_coords": "Koordinata: {c}",
    "map_auto": "Xarita ochilganda joylashuv avtomatik so'raladi: brauzer ruxsatini bering.",
    "map_ext": "Xarita ochilganda kutubxona jsDelivr'dan, plitkalar OpenStreetMap'dan yuklanadi.",
    "exit_cta": "Tezkor chiqish va tozalash",
    "exit_sub": "Brauzer tarixini sayt o'chira olmaydi",
    "privacy_card_title": "Maxfiylik himoyasi",
    "privacy_card_text": "Ariza yubormasangiz, hech qanday ma'lumot yig'ilmaydi",
    "cv_copy": "Namunani nusxalash",
    "hl_label_helpline": "Ishonch telefoni",
    "hl_sub_1146": "(zo'ravonlik va tazyiq)",
    "hl_label_emergency": "Shoshilinch yordam",
    "hl_sub_112": "(favqulodda vaziyatlar)",
    "law_basics_title": "Qonun bo'yicha asosiy ma'lumot",
    "law_contacts_title": "Kimga murojaat qilish mumkin",
    "page_not_found": "Sahifa topilmadi",
    "alt_audience_note": "Qonun asosan xotin-qizlarni himoya qiladi, lekin zo'ravonlikka har kim uchrashi mumkin: yordam uchun 102/112 va yuristga murojaat qiling.",
    "contact_cta": "Tezkor aloqa",
    "contact_title": "Tezkor aloqa va ishonch telefonlari",
    "contact_intro": "Quyidagi raqamlarga qo'ng'iroq qiling: buning uchun saytga hech qanday ma'lumot kiritish shart emas.",
    "close": "Yopish",
    "our_line": "Bizning liniya",
    "copy_aria": "Nusxalash: {v}",
    "toast_copied": "Nusxalandi: {v}",
    "toast_copy_fail": "Nusxalab bo'lmadi: qo'lda belgilab oling.",
    "videos_load": "Videolarning rasmlarini yuklash",
    "videos_load_note": "Tugma bosilganda preview rasmlar YouTube serverlaridan yuklanadi (tashqi so'rov).",
    "video_direct": "Video",
    "video_search": "Qidiruv",
    "video_lang_uz": "O'zbekcha video",
    "regions_title": "Hududiy ma'lumotnoma (zaxira)",
    "regions_intro": "Xaritada IIB topilmasa yoki internet sekin bo'lsa: hududingizni tanlang.",
    "region_label": "Hudud",
    "region_pick": "Hududni tanlang",
    "region_center": "Hudud markazi: {c}",
    "region_helplines": "Butun respublika bo'yicha ishonch raqamlari",
    "region_police": "Ichki ishlar organi (IIB)",
    "region_inson": "«Inson» ijtimoiy xizmatlar markazi",
    "region_police_how": "Eng yaqin IIB: 102 ga qo'ng'iroq qiling yoki xaritada qidiring.",
    "region_inson_how": "Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
    "region_map_btn": "Xaritada IIB larni ko'rsat",
    "region_g_police": "Google Maps: IIB qidirish",
    "region_g_inson": "Google Maps: «Inson» markazi",
    "region_marker": "Hudud markazi",
    "region_suggest": "Joylashuvingizga eng yaqin hudud tanlandi.",
    "oneid_title": "OneID orqali kirish (ixtiyoriy)",
    "oneid_panel": "Rasmiy murojaat holatini tekshirish yoki kurslarga ariza yuborish uchun ixtiyoriy kirish. Oddiy foydalanish va SOS xizmatlari uchun kirish hech qachon talab qilinmaydi.",
    "oneid_btn": "OneID orqali kirish",
    "oneid_warn_title": "Diqqat: anonimlik bekor qilinadi",
    "oneid_warn": "OneID orqali kirish shaxsingizni tasdiqlaydi va anonimlikni bekor qiladi.",
    "oneid_warn2": "Faqat rasmiy ariza yuborish yoki murojaat holatini tekshirish kerak bo'lsa davom eting. Anonim yordam uchun kirish shart emas.",
    "oneid_continue": "Davom etish",
    "oneid_cancel": "Bekor qilish",
    "oneid_processing": "OneID javobi tekshirilmoqda...",
    "oneid_ok": "OneID orqali tasdiqlandi.",
    "oneid_fail": "OneID orqali kirish bajarilmadi. Anonim rejimda davom etishingiz mumkin.",
    "oneid_bad_state": "Xavfsizlik tekshiruvi (state) mos kelmadi: kirish bekor qilindi.",
    "oneid_no_backend": "OneID serveri sozlanmagan.",
    "people_legal_title": "Huquqiy yordam beruvchi mutaxassislar",
    "people_psy_title": "Bepul maslahat beruvchi psixolog",
    "people_verified": "Tasdiq: {v}",
    "form_apply": "Ariza berish",
    "form_step": "{n}-qadam / {m}",
    "form_next": "Keyingi",
    "form_back": "Orqaga",
    "form_submit": "Yuborish",
    "form_review": "Tekshirib chiqing va tasdiqlang",
    "form_sending": "Yuborilmoqda...",
    "form_title_legal": "Huquqiy murojaat arizasi",
    "form_title_course": "Kursga ariza",
    "form_title_job": "Ish topish uchun ariza",
    "form_title_medical": "Tibbiy yordam so'rovi",
    "form_title_child": "Bolalar himoyasi bo'yicha murojaat",
    "form_title_support": "Murojaat",
    "f_name": "Ism-familiya",
    "f_phone": "Telefon raqami",
    "f_address": "Manzil (ixtiyoriy)",
    "f_topic": "Murojaat mavzusi",
    "f_desc": "Holat tavsifi",
    "f_exp": "Ish staji (yil)",
    "f_sector": "Soha",
    "f_child_age": "Bola yoshi",
    "f_course": "Yo'nalish",
    "f_service": "Xizmat",
    "f_pick": "Tanlang...",
    "f_consent": "Ma'lumotlarim ariza ko'rib chiqilishi uchun uzatilishiga roziman",
    "f_privacy": "Diqqat: ariza shaxsiy ma'lumot (ism, telefon, manzil) o'z ichiga oladi. Anonim qolishni xohlasangiz, ariza yubormay 1146 ga qo'ng'iroq qiling.",
    "f_emergency": "Xavf ostida bo'lsangiz yoki bola xavfda bo'lsa, ariza to'ldirmang: darhol 102, 103 yoki 112 ga qo'ng'iroq qiling.",
    "f_required": "Bu maydon to'ldirilishi shart",
    "f_name_bad": "Ism-familiyani to'liq yozing",
    "f_phone_bad": "Telefon raqamini to'g'ri kiriting (masalan, +998 90 123 45 67)",
    "f_desc_short": "Kamida 10 ta belgi yozing",
    "f_age_bad": "Bola yoshi 0 dan 17 gacha bo'lishi kerak",
    "f_exp_bad": "0 dan 60 gacha son kiriting",
    "f_consent_req": "Davom etish uchun rozilik kerak",
    "form_ok_legal": "Arizangiz qabul qilindi, administratorlarimiz {h} soat ichida bog'lanishadi.",
    "form_ok_contact": "Siz bilan administratorlarimiz {h} soat ichida bog'lanishadi.",
    "form_ok_plain": "Arizangiz qabul qilindi.",
    "form_local_title": "Ariza tayyorlandi, lekin YUBORILMADI",
    "form_local_text": "Bu saytga hozircha ariza qabul qiluvchi server ulanmagan, shuning uchun ma'lumotlaringiz hech kimga yuborilmadi. Quyidagi tayyor matnni nusxalab, ariza qabul qiladigan organga o'zingiz topshiring.",
    "form_err": "Ariza yuborilmadi (aloqa xatosi). Quyidagi tayyor matnni nusxalab oling yoki qo'ng'iroq qiling.",
    "form_where": "Qayerga topshirish: yaqin ichki ishlar organi, mahalla, bandlik markazi yoki my.gov.uz; shoshilinch holatda 102, 103, 112.",
    "form_copy": "Ariza matnini nusxalash",
    "form_kind_line": "Ariza: {k}",
    "form_subject_line": "Mavzu: {s}",
    "extras_bottom": "Shoshilinch tibbiy yordam",
    "extras_help_title": "Ariza qabul qilinadigan xizmatlar",
    "service_site": "Rasmiy sayt",
    "video_official": "Rasmiy manba",
    "video_channel": "Kanal",
    "video_open_yt": "YouTube’da ochish",
    "hero_img_alt": "Adolat tarozisi tasviri",
    "exit_again": "Chiqish uchun Esc ni yana bosing",
    "discard_title": "Arizani yopamizmi?",
    "discard_text": "Siz kiritgan ma’lumotlar saqlanmaydi va o‘chib ketadi.",
    "discard_ok": "Ha, yopilsin",
    "discard_cancel": "Davom etaman",
    "lang_note": "Til tanlovingiz shu qurilmada eslab qolinadi. «Tezkor chiqish» uni ham o‘chiradi.",
    "nav_more": "Yana",
    "page_home_title": "Bosh sahifa",
    "noscript_title": "JavaScript o‘chirilgan"
   },
   "law": {
    "updated": "2026-yil noyabr",
    "disclaimer": "Bu ma'lumot ochiq manbalar asosida 2026-yil noyabrida yozilgan umumiy ma'lumot, huquqiy maslahat emas. Qonunlar o'zgarib turadi: rasmiy matnni lex.uz da tekshiring yoki yurist bilan maslahatlashing.",
    "topics": [
     {
      "key": "law_basics",
      "title": "Qaysi qonun himoya qiladi",
      "text": "2019-yil 2-sentyabrda qabul qilingan \"Xotin-qizlarni tazyiq va zo'ravonlikdan himoya qilish to'g'risida\"gi O'RQ-561-son Qonun jabrlanganlarga davlat himoyasini kafolatlaydi. Tazyiq va zo'ravonlik haqida xabar bergan shaxsning va jabrlanuvchining shaxsiy ma'lumotlari qonunda belgilangan tartibda sir saqlanadi."
     },
     {
      "key": "protection_order",
      "title": "Himoya orderi nima va qanday olinadi",
      "text": "Himoya orderi ichki ishlar organlari (profilaktika inspektori) tomonidan beriladi; tartibni Vazirlar Mahkamasining 2020-yil 4-yanvardagi 3-son qarori belgilaydi. Order zo'ravonlik qilgan shaxsga tazyiq va zo'ravonlik qilishni, jabrlanuvchi bilan aloqa qilishni taqiqlaydi (ish va ta'lim muassasalarida bilvosita aloqa bundan mustasno bo'lishi mumkin). Murojaat: eng yaqin ichki ishlar organi, profilaktika inspektori yoki 102."
     },
     {
      "key": "responsibility",
      "title": "Zo'ravonlik uchun qanday javobgarlik bor",
      "text": "2023-yil 11-apreldagi O'RQ-829-son Qonun bilan oilaviy (maishiy) zo'ravonlik uchun alohida javobgarlik kiritilgan: Ma'muriy javobgarlik to'g'risidagi kodeksda (59-2-modda) va Jinoyat kodeksida (126-1-modda). Umumiy tamoyil: zo'ravonlik birinchi marta sodir etilganda va oqibati og'ir bo'lmasa ma'muriy javobgarlik, takror sodir etilsa yoki sog'likka jiddiy zarar yetsa jinoiy javobgarlik. Jazo (jarima, ma'muriy qamoq yoki ozodlikdan mahrum qilish) holatga qarab belgilanadi, og'ir holatlarda uzoq muddatli ozodlikdan mahrum qilish ham mumkin. Aniq modda qismi, jarima va muddat o'zgarib turadi: lex.uz da tekshiring."
     },
     {
      "key": "kinds",
      "title": "Zo'ravonlik turlari",
      "text": "Qonunda zo'ravonlikning asosiy turlari: jismoniy, psixologik, jinsiy va iqtisodiy zo'ravonlik. Faqat kaltaklash emas: doimiy tahqirlash, qo'rqitish, pulni nazorat qilish, ishlashni yoki o'qishni taqiqlash ham zo'ravonlik bo'lishi mumkin."
     },
     {
      "key": "children",
      "title": "Bola ham jabrlangan bo'lsa",
      "text": "Bolaga nisbatan oilaviy zo'ravonlik uchun ham javobgarlik belgilangan (2024-yil 21-oktyabrdagi O'RQ-978-son Qonun). Bola xavf ostida bo'lsa, darhol 102 ga qo'ng'iroq qiling."
     },
     {
      "key": "evidence",
      "title": "Dalillarni qanday saqlash kerak",
      "text": "Xavfsiz bo'lsangiz: jarohat fotosuratlari (sana bilan), tibbiy ko'rik ma'lumotnomasi, tahdidli xabarlar va qo'ng'iroqlar skrinshoti, guvohlar ismi. Dalillarni zo'ravon shaxs kira olmaydigan joyda (ishonchli odamda yoki alohida hisobda) saqlang."
     }
    ],
    "contacts": [
     {
      "title": "Ichki ishlar organi va profilaktika inspektori",
      "text": "102. Himoya orderi shu yerda rasmiylashtiriladi. Ariza yozma yoki og'zaki bo'lishi mumkin; ariza qabul qilinganini tasdiqlovchi raqam yoki hujjatni so'rang."
     },
     {
      "title": "Tez tibbiy yordam",
      "text": "103. Jarohat bo'lsa tibbiy ko'rikdan o'ting va ma'lumotnomani saqlang."
     },
     {
      "title": "Yagona dispetcherlik xizmati",
      "text": "112. Tazyiq yoki zo'ravonlik haqida shu raqam orqali ham xabar berish mumkin."
     },
     {
      "title": "Ishonch telefoni",
      "text": "1146 (qisqa raqam): tazyiq va zo'ravonlikka uchragan xotin-qizlar uchun huquqiy, tibbiy-psixologik ma'lumot va murojaat qabul qilish. Oila va xotin-qizlar qo'mitasining ishonch telefoni: +998 71 202-10-59 (gov.uz). Raqamlar o'zgarishi mumkin: rasmiy saytda tekshiring."
     },
     {
      "title": "«Inson» ijtimoiy xizmatlar markazlari",
      "text": "Tazyiq va zo'ravonlik haqida «Inson» markaziga yoki hududdagi ijtimoiy xodimga murojaat qilish mumkin. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang."
     },
     {
      "title": "Mahalla va Oila va xotin-qizlar qo'mitasi",
      "text": "Mahalla raisi va xotin-qizlar faoli bilan mahalla fuqarolar yig'ini idorasida yoki 1146 orqali bog'laning."
     },
     {
      "title": "Ayollarni reabilitatsiya va moslashtirish markazlari",
      "text": "Ijtimoiy himoya milliy agentligi tizimida: vaqtinchalik boshpana va ijtimoiy-huquqiy yordam. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang."
     },
     {
      "title": "Prokuratura va sud",
      "text": "Qonun buzilishi haqida ariza va da'vo uchun. Hududiy prokuratura va sud manzillarini my.gov.uz yoki 102 orqali aniqlang; onlayn shikoyat: pm.gov.uz."
     }
    ]
   },
   "portal": {
    "services": [
     {
      "key": "shelter",
      "title": "Zo‘ravonlikdan himoya",
      "summary": "Himoya orderi, xavfsiz joy va shoshilinch yordam",
      "intro": "Uyda qolish xavfli bo'lsa, vaqtinchalik xavfsiz joy topish mumkin. Qonunga ko'ra jabrlanuvchi maxsus markazga olti oygacha muddatga joylashtirilishi mumkin (tartibni so'rang).",
      "calls": [
       "102",
       "112",
       "1146"
      ],
      "items_title": "Xavfsiz joy va tayyorgarlik",
      "items": [
       {
        "title": "Reabilitatsiya markazlari",
        "what": "Ijtimoiy himoya milliy agentligi tizimidagi hududiy markazlar vaqtinchalik yashash, psixologik va ijtimoiy-huquqiy yordam beradi.",
        "where": "102, 112, 1146, ichki ishlar organi, mahalla orqali yo'nalish oling. Manzil va telefon: 1146 yoki ihma.uz orqali."
       },
       {
        "title": "Qarindosh yoki do'stlikda vaqtincha",
        "what": "Ishonchli odam uyiga o'ting, kelishuv oldindan bo'lsa yaxshi. Zo'ravon shaxs bilishi mumkin bo'lgan joyni tanlamang.",
        "where": "Ishonchli odam bilan oldindan gaplashing."
       },
       {
        "title": "Xavfsizlik rejasi",
        "what": "Kod so'z, chiqish yo'li, telefon zaryadi, bolalar bilan ketish tartibi va yaqin IIB manzilini oldindan biling.",
        "where": "Yaqin IIB ni \"Xarita\" bo'limidan toping."
       }
      ],
      "lists": [
       {
        "title": "Shoshilinch sumka ro'yxati",
        "items": [
         "Pasport/ID karta va bolalarning tug'ilganlik guvohnomalari",
         "Nikoh guvohnomasi va boshqa muhim hujjatlar nusxasi",
         "Naqd pul va bank kartasi",
         "Dori-darmonlar va tibbiy ma'lumotnomalar",
         "Telefon, zaryadka va quvvat banki",
         "Kalitlar va bir-ikki kunlik kiyim",
         "Bolalar uchun zarur narsalar",
         "Yaqin odamlar telefon raqamlari qog'ozda"
        ]
       }
      ],
      "links": [
       {
        "title": "Eng yaqin IIB ni xaritadan topish",
        "route": "map"
       }
      ],
      "notes": [],
      "process_title": "Murojaat qilish tartibi",
      "process": [
       "Xavf bo'lsa 102 yoki 112 ga qo'ng'iroq qiling; imkon bo'lsa xavfsiz joyga o'ting.",
       "1146 ga qo'ng'iroq qilib, joylashtirish bo'yicha yo'llanma so'rang.",
       "Ichki ishlar organi yoki mahalla orqali ariza bering: ular reabilitatsiya markaziga yo'naltiradi.",
       "Hujjatlar va zarur narsalarni (shoshilinch sumka) oling.",
       "Markazning aniq manzili va qabul tartibi yo'llanma asosida xabar qilinadi."
      ],
      "privacy_note": "Xavfsizlik uchun boshpanalarning aniq manzillari ochiq e'lon qilinmaydi: ularni topish, yo'llanma olish va yetib borish tartibini 1146, 112 yoki ichki ishlar organi bildiradi. Quyida eng yaqin IIB ni xaritadan topishingiz mumkin.",
      "map_btn": "Eng yaqin IIB ni xaritadan topish",
      "regions_btn": "Hududiy ma'lumotnoma",
      "videos": [
       "2lMYU6zUe-8",
       "6W2-qkOZIws",
       "34sk-uNsHqk",
       "ta0_X5EFiCA",
       "QGnoc1Kvj1Q"
      ],
      "videos_title": "Mavzuga oid videolar (YouTube)"
     },
     {
      "key": "psychology",
      "title": "Psixologik yordam",
      "summary": "Stress, ruhiy bosim va maslahat",
      "intro": "Qo'rquv, uyat, charchoq va xavotir bunday holatda tabiiy tuyg'ular. Siz aybdor emassiz. Quyida bugunoq qo'llash mumkin bo'lgan yordam turlari va o'zini tiklash usullari.",
      "calls": [
       "1146",
       "103",
       "112"
      ],
      "crisis": "Agar o'zingizga zarar yetkazish yoki hayotdan voz kechish haqida o'ylasangiz, yolg'iz qolmang: darhol 103 yoki 112 ga qo'ng'iroq qiling, 1146 ga murojaat qiling va yaqin odamingizga ayting.",
      "items_title": "Yordam turlari va o'zini tiklash",
      "items": [
       {
        "title": "Birinchi yordam: tinchlanish",
        "what": "Sekin nafas oling: 4 soniya nafas olish, 6 soniya chiqarish, 5 marta. Yana 5-4-3-2-1: 5 ta narsani ko'ring, 4 tasiga teging, 3 ta tovushni eshiting, 2 ta hidni sezing, 1 ta ta'mni his qiling.",
        "where": "Istalgan joyda, hoziroq."
       },
       {
        "title": "Ishonch telefoni va psixolog bilan suhbat",
        "what": "Anonim suhbat qilish va mutaxassis maslahatini olish.",
        "where": "1146; «Inson» markazlari psixologlari; reabilitatsiya markazlari. Markaz aloqasi: ihma.uz yoki 1146."
       },
       {
        "title": "Ishonchli odam va qo'llab-quvvatlash guruhi",
        "what": "Bitta ishonchli odamga holatingizni ayting. Shunga o'xshash vaziyatdagi odamlar bilan suhbat yolg'izlik hissini kamaytiradi.",
        "where": "Qarindosh, do'st, mahalla xotin-qizlar faoli; «Inson» markazlari."
       },
       {
        "title": "Uyqu, ovqat, harakat",
        "what": "Tiklanish tanadan boshlanadi: bir xil vaqtda uxlash, kuniga 3 marta ovqat, suv, 15-20 daqiqa piyoda yurish.",
        "where": "Har kuni, kichik qadamlar bilan."
       },
       {
        "title": "O'zingizni ayblamang",
        "what": "Zo'ravonlik uchun faqat zo'ravonlik qilgan shaxs javobgar. \"Nega chidadim\" yoki \"men aybdorman\" degan fikrlar tabiiy, lekin haqiqat emas.",
        "where": "Psixolog bilan suhbatda ushbu fikrlar ustida ishlash mumkin."
       },
       {
        "title": "Chegaralar va xavfsizlik rejasi",
        "what": "Ishonchli odam bilan \"kod so'z\" kelishib oling, hujjat va pulni bir joyga yig'ing, xavf bo'lsa borishingiz mumkin bo'lgan joyni oldindan belgilang.",
        "where": "\"Vaqtinchalik boshpana\" bo'limiga qarang."
       },
       {
        "title": "Bolalar uchun yordam",
        "what": "Zo'ravonlikni ko'rgan bolalar xavotir, qo'rquv va tajovuzkorlikka moyil bo'lishi mumkin. Ularga bolalar psixologi yordam beradi.",
        "where": "Bolalar psixologi («Inson» markazi, poliklinika); bolalar himoyasi ishonch telefoni 1246 (rasmiy manbada tekshiring)."
       },
       {
        "title": "Qachon mutaxassisga murojaat qilish kerak",
        "what": "Quyidagilar 2 haftadan ortiq davom etsa: uyqusizlik, vahima hujumlari, kuchli tashvish, ishtahaning keskin o'zgarishi, doimiy qayg'u.",
        "where": "Poliklinika (psixolog/shifokor), «Inson» markazi, 1146."
       }
      ],
      "videos_title": "Xotirjamlik uchun video va audio (YouTube)",
      "videos": [
       "B5aD5_oGiNc",
       "0seipZ1zqZg",
       "tBGp002FJNU",
       "sjC3AXIDYyU"
      ],
      "anon_chat": true,
      "tips_title": "Stressni kamaytiruvchi 5 ta amaliy usul",
      "tips": [
       {
        "title": "Sekin nafas olish",
        "text": "4 soniya nafas oling, 6 soniya chiqaring. 5 marta takrorlang."
       },
       {
        "title": "5-4-3-2-1 usuli",
        "text": "5 ta narsani ko'ring, 4 tasiga teging, 3 ta tovushni eshiting, 2 ta hidni sezing, 1 ta ta'mni his qiling."
       },
       {
        "title": "Mushaklarni bo'shashtirish",
        "text": "Har bir mushak guruhini 5 soniya taranglang, so'ng bo'shating: oyoq, qorin, qo'l, yelka, yuz."
       },
       {
        "title": "Qisqa piyoda yurish",
        "text": "10-15 daqiqa tanaffus qiling, suv iching, imkon bo'lsa toza havoga chiqing."
       },
       {
        "title": "Fikrlarni yozib chiqish",
        "text": "Xavotirlarni qog'ozga yozing, so'ng \"bugun hal qila oladiganlarim\" va \"qo'limdan kelmaydiganlari\"ga ajrating."
       }
      ],
      "tips_note": "Agar holat yomonlashsa yoki 2 haftadan ortiq davom etsa, psixolog yoki 1146 ga murojaat qiling."
     },
     {
      "key": "legal",
      "title": "Huquqiy maslahat",
      "summary": "Huquqlaringizni himoya qilishda yordam",
      "intro": "Zo'ravonlik va tazyiq jinsidan qat'i nazar har kimga duch kelishi mumkin. Quyida 10 ta asosiy huquqiy yordam turi va har biri uchun qayerga murojaat qilish ko'rsatilgan. Qonun va tartiblar o'zgarib turadi: rasmiy manbada (lex.uz) yoki yurist bilan tekshiring.",
      "calls": [
       "102",
       "112",
       "1146"
      ],
      "items_title": "10 ta huquqiy yordam turi va qayerga murojaat qilish",
      "items": [
       {
        "title": "Himoya orderi",
        "what": "Zo'ravonlik qilgan shaxsning sizga yaqinlashishi, aloqa qilishi va tazyiq o'tkazishini taqiqlovchi rasmiy hujjat. Order 30 kungacha muddatga beriladi va muddati uzaytirilishi mumkin.",
        "where": "Eng yaqin ichki ishlar organi, profilaktika inspektori, 102 yoki 112."
       },
       {
        "title": "Zo'ravonlik haqida ariza berish",
        "what": "Hodisa haqida xabar berish va ish qo'zg'atilishini so'rash. Ariza qabul qilinganini tasdiqlovchi hujjat yoki raqamni oling.",
        "where": "102, 112 yoki ichki ishlar organi; maslahat uchun 1146."
       },
       {
        "title": "Tibbiy ko'rik va jarohatni rasmiylashtirish",
        "what": "Jarohat va sog'liq holatini tibbiy hujjatda qayd ettirish: keyinchalik muhim dalil bo'ladi.",
        "where": "Eng yaqin shifoxona yoki poliklinika (103). Ichki ishlar organi sud-tibbiy ko'rikka yo'llanma berishi mumkin."
       },
       {
        "title": "Dalillarni saqlash",
        "what": "Sanali fotosuratlar, tahdidli xabarlar va qo'ng'iroqlar skrinshoti, ovozli yozuvlar, guvohlar ismi.",
        "where": "Ishonchli odamda yoki alohida hisobda saqlang; ariza bilan birga topshiring."
       },
       {
        "title": "Nikohni bekor qilish (ajrashish)",
        "what": "Umumiy voyaga yetmagan bola yo'q va ikkala tomon rozi bo'lsa FHDYo organida; aks holda sudda ko'riladi. Tartib va muddatlar o'zgarishi mumkin.",
        "where": "FHDYo bo'limi yoki tuman (shahar) fuqarolik ishlari bo'yicha sudi. Tartibni gov.uz da tekshiring."
       },
       {
        "title": "Aliment va bola masalalari",
        "what": "Bolaning yashash joyi, aliment (bola nafaqasi) va bola bilan muloqot tartibi sud orqali belgilanadi.",
        "where": "Sud; vasiylik va homiylik organi (hokimlik/mahalla). Qaror ijrosi: majburiy ijro byurosi."
       },
       {
        "title": "Uy-joy va mol-mulk huquqi",
        "what": "Yashash joyidan noqonuniy chiqarib yuborishga qarshi himoya va umumiy mol-mulkni bo'lish.",
        "where": "Sud; hokimlik yoki mahalla; yurist maslahati."
       },
       {
        "title": "Ish joyidagi tazyiq va mehnat huquqlari",
        "what": "Ish haqi to'lanmasligi, noqonuniy ishdan bo'shatish, kamsitish va tazyiq bo'yicha shikoyat.",
        "where": "Hududiy mehnat inspeksiyasi, sud, prokuratura, ish beruvchining yuqori turuvchi organi."
       },
       {
        "title": "Moddiy zarar va ma'naviy ziyonni qoplash",
        "what": "Jarohat, davolanish, buzilgan mol-mulk va ma'naviy ziyon uchun kompensatsiya talab qilish.",
        "where": "Sud (jinoyat ishida fuqarolik da'vosi sifatida yoki alohida da'vo)."
       },
       {
        "title": "Bepul yuridik yordam va shikoyat",
        "what": "Zo'ravonlikdan jabrlanganlarga davlat hisobidan yuridik yordam mexanizmi joriy etilmoqda; advokatlik tuzilmalari ham bepul maslahat berishi mumkin. Shikoyat: prokuratura, Ombudsman, Prezident virtual qabulxonasi.",
        "where": "Ayollar va bolalarni reabilitatsiya markazlari, «Inson» markazlari, advokatlik tuzilmasi, prokuratura. Amaldagi tartibni so'rang."
       }
      ],
      "videos_title": "Video darsliklar (YouTube)",
      "videos": [
       "DfswjOCL5WE",
       "XKFvU-b8Wiw",
       "sxM4XoxnRE4",
       "uTEM3rwPcnU",
       "8IV-Jm78j4Y",
       "2lMYU6zUe-8"
      ],
      "notes": [
       "Ombudsman (Inson huquqlari bo'yicha Oliy Majlis vakili) va Prezident virtual qabulxonasiga rasmiy sayt orqali murojaat qilish mumkin. Rasmiy saytlar: ombudsman.uz (Ombudsman) va pm.gov.uz (Prezident virtual qabulxonasi)."
      ],
      "show_law": true,
      "officials_title": "Rasmiy kontaktlar: kimga murojaat qilish",
      "officials": [
       {
        "title": "Ichki ishlar organi va profilaktika inspektori",
        "text": "Himoya orderi va ariza qabul qilish. Mahalla profilaktika inspektori aloqasini mahalla idorasidan yoki 102 orqali oling.",
        "call": "102"
       },
       {
        "title": "Yagona dispetcherlik xizmati",
        "text": "Favqulodda holatlar uchun yagona raqam.",
        "call": "112"
       },
       {
        "title": "Ishonch telefoni",
        "text": "Tazyiq va zo'ravonlik bo'yicha maslahat va yo'naltirish.",
        "call": "1146"
       },
       {
        "title": "Prokuratura",
        "text": "Qonun buzilishi haqida shikoyat: Prezident virtual qabulxonasi; hududiy prokuratura manzilini my.gov.uz orqali aniqlang.",
        "url": "https://pm.gov.uz"
       },
       {
        "title": "Ombudsman",
        "text": "Inson huquqlari bo'yicha murojaat va shikoyat.",
        "url": "https://ombudsman.uz"
       }
      ],
      "laws_title": "Asosiy qonun moddalari (qisqa tushuntirish)",
      "laws": [
       {
        "title": "O'RQ-561 (2019): xotin-qizlarni tazyiq va zo'ravonlikdan himoya qilish",
        "text": "Himoya orderi, xabar bergan shaxs ma'lumotlarining sir saqlanishi va davlat organlarining vazifalarini belgilaydi."
       },
       {
        "title": "Himoya orderi",
        "text": "Ichki ishlar organi beradi; zo'ravon shaxsga yaqinlashish, aloqa qilish va tazyiqni taqiqlaydi. 30 kungacha muddatga beriladi va uzaytirilishi mumkin."
       },
       {
        "title": "MJtK 59-2-modda",
        "text": "Oilaviy zo'ravonlik uchun ma'muriy javobgarlik (odatda birinchi holat va og'ir oqibatsiz)."
       },
       {
        "title": "JK 126-1-modda",
        "text": "Oilaviy zo'ravonlik uchun jinoiy javobgarlik (takror yoki og'ir oqibat). Jazo turi va muddati holatga bog'liq."
       },
       {
        "title": "O'RQ-829 (2023) va O'RQ-978 (2024)",
        "text": "Oilaviy zo'ravonlik uchun javobgarlikni kiritgan va bolaga nisbatan zo'ravonlikni ham qamragan o'zgartirishlar."
       }
      ],
      "laws_note": "Modda raqamlari va mazmuni o'zgarishi mumkin: rasmiy matnni lex.uz da tekshiring. Bu yuridik maslahat emas.",
      "form": "legal",
      "form_btn": "Ariza tayyorlash (bosqichma-bosqich)"
     },
     {
      "key": "housing",
      "title": "Iqtisodiy ko‘mak",
      "summary": "Uy-joy subsidiyasi va moliyaviy yordam",
      "intro": "Yosh oilalar va muhtoj fuqarolar uchun davlat subsidiyasi yoki imtiyozli ipoteka dasturlari bo'lishi mumkin. Shartlar tez-tez o'zgaradi: dastur shartlarini mahalla, bank bo'limi yoki rasmiy sayt orqali aniqlang.",
      "calls": [],
      "lists": [
       {
        "title": "Odatda kerak bo'ladigan hujjatlar (dastur shartiga qarab)",
        "items": [
         "Pasport yoki ID karta",
         "Nikoh guvohnomasi (agar mavjud bo'lsa)",
         "Bolalarning tug'ilganlik guvohnomalari",
         "Oila tarkibi haqida mahalla ma'lumotnomasi",
         "Daromad yoki ish joyi haqida ma'lumotnoma",
         "Uy-joyga muhtojlik yoki uy-joy yo'qligi haqida hujjat",
         "Bank anketasi va ariza",
         "Boshlang'ich badal bo'lsa, uni tasdiqlovchi hujjat"
        ]
       },
       {
        "title": "Qadamlar",
        "items": [
         "1. Dastur shartlarini mahalla, bank yoki rasmiy saytda aniqlang.",
         "2. Hujjatlarni yig'ing va nusxalarini oling.",
         "3. Bank yoki tegishli organga ariza topshiring.",
         "4. Ariza qabul qilinganini tasdiqlovchi raqamni saqlang.",
         "5. Natijani kuzating, rad etilsa sababini yozma so'rang."
        ]
       }
      ],
      "notes": [
       "Maslahat: yolg'iz ona yoki zo'ravonlikdan chiqqan oila bo'lsangiz, ijtimoiy xodim («Inson» markazi) qo'shimcha imtiyozlar haqida aytib berishi mumkin. Dastur shartlari va qaror matni: lex.uz va my.gov.uz; ariza: hududingizdagi mahalla yoki bank bo'limi."
      ],
      "types_title": "Subsidiya turlari",
      "types": [
       {
        "title": "Ipoteka krediti bo'yicha subsidiya",
        "text": "Davlat dastlabki badal va foizlarning bir qismini qoplaydi. 2026-yilda arizalar 16-martdan qabul qilinmoqda."
       },
       {
        "title": "Alohida toifalar uchun uy-joy subsidiyasi",
        "text": "Ayrim toifalar uchun alohida tartib bor (masalan, tibbiyot xodimlari, oliy toifali o'qituvchilar, madaniyat va san'at xodimlari). Arizalar muddati alohida e'lon qilinadi."
       },
       {
        "title": "Maqsadli ipoteka omonatlari bo'yicha subsidiya",
        "text": "Uy-joy uchun oldindan mablag' jamg'arganlarga beriladigan subsidiya mexanizmi."
       }
      ],
      "requirements_title": "Qo'yiladigan talablar",
      "requirements": [
       "Ariza beruvchi va turmush o'rtog'i nomida respublika bo'yicha mulk huquqi asosida turar joy bo'lmasligi.",
       "Ijtimoiy mezonlar bo'yicha belgilangan ball (ipoteka subsidiyasi uchun 2026-yil martda 30 va undan yuqori).",
       "O'rtacha oylik daromad belgilangan ijtimoiy mezonlar doirasida bo'lishi.",
       "Bank tizimi va kredit tarixiga oid talablar: aniq shartlarni bankdan so'rang.",
       "Ariza: Davlat xizmatlari markazi, myGov mobil ilovasi yoki my.gov.uz portali orqali.",
       "Shartlar va muddatlar o'zgaradi: my.gov.uz va lex.uz da tekshiring."
      ],
      "service_url": "https://my.gov.uz/uz/service/325",
      "service_btn": "Ariza: my.gov.uz xizmati (ipoteka subsidiyasi)",
      "videos": [
       "7UQmHWO-UD8",
       "E9u2NVjaExg",
       "XR41Eyk0W5k",
       "Kf1hoDHJE7k",
       "PxbcMygCEHE"
      ],
      "videos_title": "Mavzuga oid videolar (YouTube)"
     },
     {
      "key": "jobs",
      "title": "Ish bilan ta’minlash",
      "summary": "Ish topishda yordam, rezyume va bo‘sh o‘rinlar",
      "intro": "Ish topish uchun avval qisqa va aniq rezyume tayyorlang, so'ng bo'sh ish o'rinlarini va yordam beruvchi tashkilotlarni ko'rib chiqing.",
      "calls": [],
      "lists": [
       {
        "title": "Rezyume (CV) tuzish: 7 qadam",
        "items": [
         "Ism-familiya va telefon raqamingizni yozing (ishchi manzilni ko'rsatish shart emas).",
         "Maqsad: qaysi lavozimga murojaat qilyapsiz (1 qator).",
         "Ish tajribasi: oxirgisidan boshlab. Rasmiy ish bo'lmasa, uy yoki ijtimoiy ishlarni ham yozing.",
         "Ta'lim va kurslar, sertifikatlar.",
         "Ko'nikmalar: tillar, kompyuter, tikuv, pazandachilik va h.k.",
         "1 sahifadan oshirmang, xatosiz va aniq yozing.",
         "Faylni PDF qilib saqlang va telefondan ham oching."
        ]
       },
       {
        "title": "Intervyuga tayyorgarlik",
        "items": [
         "Kompaniya haqida 5 daqiqa o'qing.",
         "O'zingiz haqingizda 1 daqiqalik qisqa hikoya tayyorlang.",
         "Maosh, ish vaqti va shartnoma haqida savol bering."
        ]
       },
       {
        "title": "Yordam beruvchi tashkilotlar",
        "items": [
         "Bandlik markazlari (Mehnat agentligi): ish topish va kasbga o'qitish. Markaz aloqasi: ihma.uz yoki 1146.",
         "«Inson» ijtimoiy xizmatlar markazlari: ijtimoiy xodim yo'naltirishi mumkin.",
         "Mahalla va xotin-qizlar faoli: mahalliy ish o'rinlari haqida ma'lumot.",
         "1146 ishonch telefoni: tashkilotlarga yo'naltirish."
        ]
       }
      ],
      "cv": {
       "title": "Rezyume namunasi",
       "text": "ISM FAMILIYA\nTelefon: [raqamingiz]\n\nMAQSAD\n[Lavozim nomi]\n\nISH TAJRIBASI\n[Yillar] - [Joy/Lavozim]: [nima qildingiz, 1-2 qator]\n\nTA'LIM VA KURSLAR\n[Yil] - [Muassasa/Kurs]\n\nKO'NIKMALAR\n[Tillar, kompyuter, tikuv, pazandachilik...]"
      },
      "links_title": "Bo'sh ish o'rinlari manbalari",
      "links": [
       {
        "title": "hh.uz: ish e'lonlari",
        "url": "https://hh.uz",
        "note": "Ish e'lonlari sayti. Saytni o'zingiz tekshiring."
       },
       {
        "title": "ish.mehnat.uz: davlat ish portali",
        "url": "https://ish.mehnat.uz",
        "note": "Manzil o'zgargan bo'lishi mumkin: rasmiy manbada tekshiring."
       }
      ],
      "notes": [
       "Ogohlantirish: oldindan pul so'raydigan, passport nusxasini ishonchsiz joyga yuborishni talab qiladigan yoki \"oson va katta daromad\" va'da qiladigan e'lonlardan ehtiyot bo'ling."
      ],
      "form": "job",
      "sectors_title": "Sohani tanlang va ariza qoldiring",
      "sectors": [
       "Savdo va xizmat ko'rsatish",
       "Ta'lim va bolalar tarbiyasi",
       "Sog'liqni saqlash va parvarish",
       "Tikuvchilik va to'qimachilik",
       "Oziq-ovqat va umumiy ovqatlanish",
       "Qishloq xo'jaligi",
       "Ofis va buxgalteriya",
       "IT va dizayn",
       "Go'zallik xizmatlari",
       "Qurilish va ta'mirlash",
       "Transport va logistika",
       "Hunarmandchilik"
      ],
      "videos": [
       "vjKI-Bmk0mU",
       "SucS802rlfs",
       "5uVDIJMudOs"
      ],
      "videos_title": "Mavzuga oid videolar (YouTube)"
     },
     {
      "key": "courses",
      "title": "Kasb-hunar kurslari",
      "summary": "10 ta kasb, video darslar va ariza",
      "intro": "Mustaqil daromad erkinlikka yo'l ochadi. Eng ommabop 10 ta yo'nalish: har birida video dars qidirish havolasi va ariza bo'yicha yo'l-yo'riq bor.",
      "calls": [],
      "items_title": "Eng ommabop 10 ta kasb-hunar",
      "apply": true,
      "items": [
       {
        "title": "Tikuvchilik va bichish",
        "what": "Kiyim tikish, ta'mirlash va buyurtma asosida ishlash. Uydan boshlash mumkin.",
        "where": "Bandlik markazi (Mehnat agentligi), kasb-hunarga o'qitish markazlari, mahalla yoki «Inson» markazi. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
        "video": "gbM7QzRrwIE"
       },
       {
        "title": "IT va grafik dizayn",
        "what": "Dizayn, veb-sahifa va kompyuter ko'nikmalari; masofadan ishlash imkoni.",
        "where": "Bandlik markazi (Mehnat agentligi), kasb-hunarga o'qitish markazlari, mahalla yoki «Inson» markazi. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
        "video": "y8hgPeIlkXY"
       },
       {
        "title": "Sartaroshlik va go'zallik xizmatlari",
        "what": "Soch turmaklash, manikyur, kosmetologiya asoslari; doimiy mijozlar bilan ishlash.",
        "where": "Bandlik markazi (Mehnat agentligi), kasb-hunarga o'qitish markazlari, mahalla yoki «Inson» markazi. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
        "video": "_LmoCPkOFEk"
       },
       {
        "title": "Pazandachilik va qandolatchilik",
        "what": "Buyurtma asosida taom, tort va shirinliklar tayyorlash; kichik biznes uchun qulay.",
        "where": "Bandlik markazi (Mehnat agentligi), kasb-hunarga o'qitish markazlari, mahalla yoki «Inson» markazi. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
        "video": "PY6dFDRvxXE"
       },
       {
        "title": "Buxgalteriya va 1C",
        "what": "Hisob-kitob, soliq hisoboti va 1C dasturi; kichik korxonalarda talab katta.",
        "where": "Bandlik markazi (Mehnat agentligi), kasb-hunarga o'qitish markazlari, mahalla yoki «Inson» markazi. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
        "video": "TIaHrAS9Nq4"
       },
       {
        "title": "Onlayn savdo va marketing (SMM)",
        "what": "Marketplace va ijtimoiy tarmoqda mahsulot sotish, mijoz bilan ishlash.",
        "where": "Bandlik markazi (Mehnat agentligi), kasb-hunarga o'qitish markazlari, mahalla yoki «Inson» markazi. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
        "video": "aiXbe4ZlQkI"
       },
       {
        "title": "Hunarmandchilik (kashta, kulolchilik, to'qish)",
        "what": "An'anaviy hunarlar: sovg'a va suvenir sifatida sotish, turistlar uchun mahsulot.",
        "where": "Bandlik markazi (Mehnat agentligi), kasb-hunarga o'qitish markazlari, mahalla yoki «Inson» markazi. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
        "video": "bNwvF-AWXk4"
       },
       {
        "title": "Chet tillari va tarjimonlik",
        "what": "Ingliz, rus va boshqa tillar: o'qituvchilik, tarjima, mijozlar bilan ishlash.",
        "where": "Bandlik markazi (Mehnat agentligi), kasb-hunarga o'qitish markazlari, mahalla yoki «Inson» markazi. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
        "video": "V98sNMEy3wE"
       },
       {
        "title": "Bolalar tarbiyachisi va parvarish",
        "what": "Bog'cha yordamchisi, enaga, bolalar bilan ishlash; mehnat bozorida talab bor.",
        "where": "Bandlik markazi (Mehnat agentligi), kasb-hunarga o'qitish markazlari, mahalla yoki «Inson» markazi. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
        "video": "SLZcrwp5zLI"
       },
       {
        "title": "Agrobiznes (issiqxona, sabzavot, gul)",
        "what": "Uy yonidagi yer yoki issiqxonada sabzavot va gul yetishtirib sotish.",
        "where": "Bandlik markazi (Mehnat agentligi), kasb-hunarga o'qitish markazlari, mahalla yoki «Inson» markazi. Manzil va telefonni ihma.uz saytidan yoki 1146 orqali aniqlang.",
        "video": "cULMpX4ezS0"
       }
      ],
      "notes": [],
      "form": "course",
      "videos": [
       "9VweHLVxzeE",
       "O81iPt4YX3g",
       "Q-pLA3RPvwo",
       "Uq0zKR5RGrw",
       "pwbY8Tcbyqs"
      ],
      "videos_title": "Mavzuga oid videolar (YouTube)"
     }
    ],
    "extra": [
     {
      "title": "«Inson» ijtimoiy xizmatlar markazlari",
      "text": "Ijtimoiy xodim, psixolog va yo'naltirish xizmati. Markaz aloqasi: ihma.uz yoki 1146."
     },
     {
      "title": "Ayollar va bolalarni reabilitatsiya markazlari",
      "text": "Vaqtinchalik yashash, psixologik va ijtimoiy-huquqiy yordam."
     },
     {
      "title": "Prokuratura va sud",
      "text": "Qonun buzilishi haqida shikoyat va da'vo."
     },
     {
      "title": "Moddiy yordam",
      "text": "Ijtimoiy nafaqa va moddiy yordam mahalla orqali so'raladi. Shartlarni mahalladan aniqlang."
     },
     {
      "title": "Raqamli xavfsizlik",
      "text": "Parollarni almashtiring, joylashuvni ulashishni o'chiring, shantaj yoki kuzatuv bo'lsa 102 ga murojaat qiling va dalillarni saqlang."
     }
    ],
    "blog": [
     {
      "title": "Xavfsizlik rejasi qanday tuziladi",
      "text": "Xavfsizlik rejasi xavf paytida o'ylamasdan harakat qilishga yordam beradi. Ishonchli odamni tanlang va u bilan kod so'z kelishing. Hujjat, pul va dorilarni bir joyga yig'ing. Qaerga borishingizni va yo'lni oldindan biling. Bolalar bo'lsa, ularga oddiy qoidani o'rgating: xavf bo'lsa qo'shnining uyiga borish. Rejani zo'ravon shaxs ko'ra olmaydigan joyda saqlang."
     },
     {
      "title": "Himoya orderi: qadam-baqadam",
      "text": "1) Xavfsiz bo'lsangiz, hodisani yozib qo'ying va dalillarni saqlang. 2) Eng yaqin ichki ishlar organiga yoki profilaktika inspektoriga murojaat qiling, 102 yoki 112 ga qo'ng'iroq qilish ham mumkin. 3) Ariza qabul qilinganini tasdiqlovchi raqam yoki hujjatni so'rang. 4) Order berilsa, nusxasini ishonchli odamda ham saqlang. 5) Order buzilsa, darhol 102 ga xabar bering. Tartib o'zgarishi mumkin: lex.uz da tekshiring."
     },
     {
      "title": "O'zini tiklash: birinchi 7 kun",
      "text": "Birinchi kunlarda maqsad kichik: xavfsiz bo'lish, uxlash, ovqatlanish va suv ichish. Har kuni 15 daqiqa piyoda yuring. Bir ishonchli odam bilan gaplashing. Yangiliklar va ijtimoiy tarmoqda ko'p vaqt o'tkazmang. Kuchsiz his qilsangiz ham, bu zaiflik emas, tanangizning himoya reaktsiyasi. Bir hafta ichida psixolog yoki 1146 bilan bog'laning."
     }
    ],
    "about": {
     "text": [
      "Ochiq Muloqot - zo'ravonlik, tazyiq, ruhiy bosim va hayotdagi qiyinchiliklarga duch kelgan odamlar uchun raqamli xavfsizlik va ijtimoiy yordam platformasi. Loyiha ayollar va erkaklar uchun bir xil darajada mo'ljallangan.",
      "Biz anonim huquqiy ma'lumot, psixologik ko'mak, vaqtinchalik boshpana topishda yo'l-yo'riq, kasb o'rganish, ish topish va uy-joy subsidiyalari bo'yicha amaliy yordam beramiz."
     ],
     "goals_title": "Maqsadlarimiz",
     "goals": [
      "Xavfsizlik va maxfiylikni birinchi o'ringa qo'yish",
      "Ishonchli ma'lumot va to'g'ri manzillarga yo'naltirish",
      "Iqtisodiy mustaqillikka yordam berish: kasb, ish, uy-joy",
      "Hech kimni hukm qilmaslik va yolg'iz qoldirmaslik"
     ],
     "honest_title": "Biz nima qilmaymiz",
     "honest": "Sayt politsiyaga avtomatik signal yubormaydi. Ariza shakllari ma'lumotni faqat ariza qabul qiluvchi server ulangan bo'lsagina yuboradi; aks holda hech narsa yuborilmaydi. Xavf bo'lsa 102 yoki 112 ga qo'ng'iroq qiling."
    },
    "call_labels": {
     "102": "Militsiya",
     "103": "Tez yordam",
     "112": "Yagona dispetcher",
     "1146": "Ishonch telefoni",
     "1246": "Bolalar himoyasi"
    },
    "sources_title": "Rasmiy manbalar",
    "sources": [
     {
      "url": "https://my.gov.uz",
      "title": "my.gov.uz",
      "note": "Yagona interaktiv davlat xizmatlari portali"
     },
     {
      "url": "https://lex.uz",
      "title": "lex.uz",
      "note": "O'zbekiston qonunchiligi milliy bazasi"
     },
     {
      "url": "https://ihma.uz",
      "title": "ihma.uz",
      "note": "Ijtimoiy himoya milliy agentligi: «Inson» markazlari"
     },
     {
      "url": "https://pm.gov.uz",
      "title": "pm.gov.uz",
      "note": "Prezident virtual qabulxonasi"
     },
     {
      "url": "https://ombudsman.uz",
      "title": "ombudsman.uz",
      "note": "Inson huquqlari bo'yicha Oliy Majlis vakili (Ombudsman)"
     }
    ],
    "extra_other_title": "Boshqa foydali xizmatlar",
    "extra_groups": [
     {
      "key": "care",
      "title": "Tibbiy yordam va bolalar himoyasi",
      "intro": "Shoshilinch holatda ariza to'ldirmang: darhol qo'ng'iroq qiling. Ariza shakli shoshilinch bo'lmagan murojaatlar uchun.",
      "bottom_call": "103",
      "items": [
       {
        "key": "medical",
        "form": "medical",
        "title": "Tibbiy yordam",
        "text": "Jarohat, ginekolog, travmatolog yoki psixiatr ko'rigi. Shoshilinch holatda 103 ga qo'ng'iroq qiling.",
        "calls": [
         "103"
        ]
       },
       {
        "key": "child",
        "form": "child",
        "title": "Bolalar himoyasi",
        "text": "Bola xavf ostida yoki zo'ravonlikka uchragan bo'lsa. Darhol 102 yoki bolalar ishonch telefoni 1246 (rasmiy manbada tekshiring).",
        "calls": [
         "102",
         "1246"
        ]
       }
      ],
      "videos": [
       "CQvn4yjceJQ",
       "u68tS2Zc1ts",
       "SLZcrwp5zLI",
       "VXOrUNDHkbk"
      ]
     },
     {
      "key": "support",
      "title": "Bandlik, mahalla, Ombudsman va yuridik klinikalar",
      "intro": "Murojaatingiz tavsifini yozing: biz uni qayerga yo'naltirish mumkinligini tushuntiramiz.",
      "bottom_call": "",
      "items": [
       {
        "key": "employment",
        "form": "support",
        "title": "Bandlik markazlari",
        "text": "Ish topish, kasbga o'qitish va ijtimoiy ko'mak. my.gov.uz orqali ham murojaat qilish mumkin.",
        "calls": [],
        "url": "https://my.gov.uz"
       },
       {
        "key": "mahalla",
        "form": "support",
        "title": "Mahalla",
        "text": "Mahalla raisi, xotin-qizlar faoli va profilaktika inspektori bilan aloqa; moddiy yordam va ijtimoiy masalalar.",
        "calls": [
         "1146"
        ]
       },
       {
        "key": "ombudsman",
        "form": "support",
        "title": "Ombudsman",
        "text": "Inson huquqlari bo'yicha murojaat va shikoyat rasmiy sayt orqali.",
        "calls": [],
        "url": "https://ombudsman.uz"
       },
       {
        "key": "clinics",
        "form": "support",
        "title": "Yuridik klinikalar",
        "text": "Universitetlardagi yuridik klinikalar va nodavlat tashkilotlar bepul maslahat berishi mumkin; ro'yxatni my.gov.uz va universitet saytlaridan toping.",
        "calls": []
       }
      ],
      "videos": [
       "5uVDIJMudOs",
       "vjKI-Bmk0mU",
       "ta0_X5EFiCA"
      ]
     }
    ],
    "extras_disclaimer": "\"Qo'shimcha yordam turlari\" sahifasi umumiy ma'lumot beradi va mutaxassis maslahatining o'rnini bosmaydi.",
    "extras_tagline": "Ushbu xizmatlar ochiq muloqot va yangi imkoniyatlarni taqdim etib, ishonch telefonlari orqali aloqani ta'minlaydi.",
    "page_videos": {
     "home": [
      "2lMYU6zUe-8",
      "B5aD5_oGiNc",
      "DfswjOCL5WE",
      "7UQmHWO-UD8"
     ],
     "help": [
      "ta0_X5EFiCA",
      "6W2-qkOZIws",
      "CQvn4yjceJQ",
      "5uVDIJMudOs"
     ],
     "blog": [
      "34sk-uNsHqk",
      "h-pbf6-sDJc",
      "_5FZNKpUn10",
      "VXOrUNDHkbk"
     ],
     "map": [
      "ta0_X5EFiCA",
      "2lMYU6zUe-8"
     ],
     "about": [
      "QGnoc1Kvj1Q",
      "34sk-uNsHqk"
     ]
    },
    "page_videos_title": "Mavzuga oid videolar (YouTube)"
   }
  },
  "ru": {
   "ui": {
    "nav_main_aria": "Главное меню",
    "nav_map": "Карта",
    "footer_note": "Эта страница даёт общую информацию и не заменяет консультацию специалиста.",
    "quick_exit_aria": "Быстро покинуть страницу",
    "lang_label": "Язык",
    "home": "Главная",
    "back_home": "Вернуться на главную",
    "map_title": "Ближайшие органы внутренних дел",
    "privacy_label": "О конфиденциальности:",
    "map_privacy": "ваше местоположение не отправляется на наш сервер и не сохраняется. Для поиска ближайших органов внутренних дел приблизительные координаты (с точностью около 100 м) отправляются в открытый картографический сервис (OpenStreetMap / Overpass), а при построении маршрута — в OSRM. Если телефоном пользуется другой человек, он может увидеть историю браузера: при необходимости нажмите кнопку «Быстрый выход».",
    "btn_locate": "Определить моё местоположение (GPS)",
    "btn_clear": "Очистить",
    "mode_label": "Тип маршрута (для Google Maps)",
    "mode_driving": "На машине",
    "mode_walking": "Пешком",
    "mode_transit": "Транспорт",
    "map_aria": "Карта",
    "results_aria": "Ближайшие органы внутренних дел",
    "map_footnote": "Данные карты внесены участниками OpenStreetMap и могут быть неполными. Расстояние считается по прямой. В сомнительных случаях звоните 102.",
    "status_initial": "Включите GPS или выберите место на карте.",
    "locating": "Определяем местоположение...",
    "err_insecure": "GPS работает только по HTTPS (защищённое соединение). Выберите место на карте.",
    "err_nogeo": "Ваш браузер не поддерживает GPS. Выберите место на карте.",
    "err_default": "Не удалось определить местоположение. Выберите место на карте.",
    "err_denied": "Доступ к GPS не разрешён. Разрешите его в настройках браузера или выберите место на карте.",
    "err_timeout": "GPS не отвечает (время истекло). Попробуйте ещё раз или выберите место на карте.",
    "you_are_here": "Вы здесь",
    "searching": "Ищем ближайшие органы внутренних дел...",
    "err_overpass": "Не удалось подключиться к картографическому сервису. Проверьте интернет и повторите попытку или позвоните 102.",
    "none_found": "В радиусе 30 км на карте ничего не найдено (данные могут быть неполными). Позвоните 102.",
    "pick_hint": "Нажмите на карте место, где вы находитесь.",
    "pick_active": "Нажмите место на карте...",
    "pick_btn": "Выбрать место на карте",
    "none_short": "Ничего не найдено. Позвоните 102.",
    "found": "Найдено ближайших: {n}. Нажмите кнопку для маршрута.",
    "unnamed": "Орган внутренних дел (название не указано)",
    "approx_km": "Примерно {d} км (по прямой)",
    "route_btn": "Показать путь на карте",
    "gmaps_btn": "Маршрут в Google Maps",
    "call": "Позвонить: {phone}",
    "routing": "Строим маршрут...",
    "route_ok": "На машине примерно {km} км, {min} мин. Для точного маршрута используйте кнопку Google Maps.",
    "route_fail": "Не удалось построить маршрут. Используйте кнопку Google Maps.",
    "skip_link": "Перейти к содержимому",
    "nav_home": "Главная",
    "nav_help": "Виды помощи",
    "nav_about": "О нас",
    "tagline": "Вы не одни!",
    "about_title": "О проекте",
    "map_load_fail": "Не удалось загрузить библиотеку карты. Проверьте интернет.",
    "footer_tagline": "Помощь — это новая возможность!",
    "nav_legal": "Правовая помощь",
    "nav_blog": "Блог",
    "menu_btn": "Меню",
    "bot_connect": "Подключить Telegram-бота",
    "hero_title2": "Ochiq Muloqot — помощь для всех!",
    "hero_lead2": "Мы рядом, когда вы сталкиваетесь с насилием, давлением, правовыми проблемами и жизненными трудностями.",
    "audience": "Этот проект в равной степени рассчитан на женщин и мужчин.",
    "private_btn2": "Анонимное обращение",
    "listen": "Мы всегда готовы вас выслушать!",
    "together": "Вместе справимся!",
    "services_title2": "Услуги помощи",
    "back_help": "Назад к видам помощи",
    "what_label": "Что это:",
    "where_label": "Куда обращаться:",
    "video_privacy": "YouTube сохраняется в истории просмотров: в целях безопасности используйте приватный режим браузера (инкогнито). Видео принадлежат сторонним каналам: проверяйте содержание сами.",
    "apply_note": "Кнопка «Подать заявку» открывает форму. Форма отправляет данные, только если подключён сервер приёма заявок; иначе выдаётся готовый текст, который вы подаёте сами.",
    "anon_chat": "Анонимный чат (Telegram-бот)",
    "anon_note": "Бот не профессиональный психолог: он даёт информацию и направляет к специалистам.",
    "blog_title": "Блог: полезные статьи",
    "footer_contacts": "Контакты",
    "footer_numbers": "Телефоны доверия",
    "sos_btn": "SOS: нужна помощь",
    "sos_title": "Срочная помощь (SOS)",
    "sos_disclaimer": "ВАЖНО: эта кнопка НЕ отправляет автоматический сигнал в полицию. Позвоните 102 или 112 прямо сейчас, затем отправьте своё местоположение по ссылке ниже.",
    "sos_share": "Отправить местоположение:",
    "sos_msg": "Мне нужна помощь! Моё местоположение: {link}",
    "sos_copy": "Скопировать ссылку",
    "sos_locating": "SOS: определяем местоположение...",
    "sos_no_location": "Не удалось определить местоположение. Всё равно позвоните 102 или 112.",
    "sos_coords": "Координаты: {c}",
    "map_auto": "При открытии карты местоположение запрашивается автоматически: разрешите доступ в браузере.",
    "map_ext": "При открытии карты библиотека загружается с jsDelivr, а плитки — с OpenStreetMap.",
    "exit_cta": "Быстрый выход и очистка",
    "exit_sub": "Сайт не может удалить историю браузера",
    "privacy_card_title": "Защита конфиденциальности",
    "privacy_card_text": "Если вы не отправляете заявку, данные не собираются",
    "cv_copy": "Скопировать образец",
    "hl_label_helpline": "Телефон доверия",
    "hl_sub_1146": "(насилие и притеснение)",
    "hl_label_emergency": "Срочная помощь",
    "hl_sub_112": "(чрезвычайные ситуации)",
    "law_basics_title": "Основная информация о законе",
    "law_contacts_title": "К кому можно обратиться",
    "page_not_found": "Страница не найдена",
    "alt_audience_note": "Закон прежде всего защищает женщин, но с насилием может столкнуться любой: за помощью обращайтесь на 102/112 и к юристу.",
    "contact_cta": "Срочная связь",
    "contact_title": "Срочная связь и телефоны доверия",
    "contact_intro": "Позвоните по номерам ниже: для этого не нужно вводить на сайте никаких данных.",
    "close": "Закрыть",
    "our_line": "Наша линия",
    "copy_aria": "Скопировать: {v}",
    "toast_copied": "Скопировано: {v}",
    "toast_copy_fail": "Не удалось скопировать: выделите вручную.",
    "videos_load": "Загрузить превью видео",
    "videos_load_note": "При нажатии превью загружаются с серверов YouTube (внешний запрос).",
    "video_direct": "Видео",
    "video_search": "Поиск",
    "video_lang_uz": "Видео на узбекском",
    "regions_title": "Региональный справочник (резерв)",
    "regions_intro": "Если на карте ничего не найдено или интернет медленный: выберите свой регион.",
    "region_label": "Регион",
    "region_pick": "Выберите регион",
    "region_center": "Центр региона: {c}",
    "region_helplines": "Телефоны доверия по всей республике",
    "region_police": "Орган внутренних дел (ОВД)",
    "region_inson": "Центр социальных услуг «Inson»",
    "region_police_how": "Ближайший ОВД: позвоните 102 или найдите на карте.",
    "region_inson_how": "Адрес и телефон уточните на ihma.uz или по номеру 1146.",
    "region_map_btn": "Показать ОВД на карте",
    "region_g_police": "Google Maps: поиск ОВД",
    "region_g_inson": "Google Maps: центр «Inson»",
    "region_marker": "Центр региона",
    "region_suggest": "Выбран ближайший к вам регион.",
    "oneid_title": "Вход через OneID (необязательно)",
    "oneid_panel": "Необязательный вход для проверки статуса официального обращения или подачи заявки на курсы. Для обычного использования и SOS вход не требуется никогда.",
    "oneid_btn": "Войти через OneID",
    "oneid_warn_title": "Внимание: анонимность будет отменена",
    "oneid_warn": "Вход через OneID подтверждает вашу личность и отменяет анонимность.",
    "oneid_warn2": "Продолжайте, только если нужно подать официальную заявку или проверить статус обращения. Для анонимной помощи вход не нужен.",
    "oneid_continue": "Продолжить",
    "oneid_cancel": "Отмена",
    "oneid_processing": "Проверяем ответ OneID...",
    "oneid_ok": "Подтверждено через OneID.",
    "oneid_fail": "Вход через OneID не выполнен. Вы можете продолжить анонимно.",
    "oneid_bad_state": "Проверка безопасности (state) не пройдена: вход отменён.",
    "oneid_no_backend": "Сервер OneID не настроен.",
    "people_legal_title": "Специалисты по правовой помощи",
    "people_psy_title": "Психолог, дающий бесплатные консультации",
    "people_verified": "Подтверждение: {v}",
    "form_apply": "Подать заявку",
    "form_step": "Шаг {n} из {m}",
    "form_next": "Далее",
    "form_back": "Назад",
    "form_submit": "Отправить",
    "form_review": "Проверьте и подтвердите",
    "form_sending": "Отправляем...",
    "form_title_legal": "Заявление о правовой помощи",
    "form_title_course": "Заявка на курс",
    "form_title_job": "Заявка на поиск работы",
    "form_title_medical": "Запрос на медицинскую помощь",
    "form_title_child": "Обращение по защите детей",
    "form_title_support": "Обращение",
    "f_name": "Имя и фамилия",
    "f_phone": "Номер телефона",
    "f_address": "Адрес (необязательно)",
    "f_topic": "Тема обращения",
    "f_desc": "Описание ситуации",
    "f_exp": "Стаж работы (лет)",
    "f_sector": "Сфера",
    "f_child_age": "Возраст ребёнка",
    "f_course": "Направление",
    "f_service": "Служба",
    "f_pick": "Выберите...",
    "f_consent": "Я согласен(на) на передачу моих данных для рассмотрения заявки",
    "f_privacy": "Внимание: заявка содержит личные данные (имя, телефон, адрес). Если хотите остаться анонимным(ой), не отправляйте заявку, а позвоните на 1146.",
    "f_emergency": "Если вам или ребёнку грозит опасность, не заполняйте заявку: немедленно звоните 102, 103 или 112.",
    "f_required": "Это поле обязательно",
    "f_name_bad": "Укажите имя и фамилию полностью",
    "f_phone_bad": "Введите номер телефона правильно (например, +998 90 123 45 67)",
    "f_desc_short": "Напишите не менее 10 символов",
    "f_age_bad": "Возраст ребёнка должен быть от 0 до 17",
    "f_exp_bad": "Введите число от 0 до 60",
    "f_consent_req": "Для продолжения нужно согласие",
    "form_ok_legal": "Ваша заявка принята, наши администраторы свяжутся с вами в течение {h} ч.",
    "form_ok_contact": "Наши администраторы свяжутся с вами в течение {h} ч.",
    "form_ok_plain": "Ваша заявка принята.",
    "form_local_title": "Заявление подготовлено, но НЕ отправлено",
    "form_local_text": "К этому сайту пока не подключён сервер приёма заявок, поэтому ваши данные никому не отправлены. Скопируйте готовый текст ниже и подайте его самостоятельно в соответствующий орган.",
    "form_err": "Заявка не отправлена (ошибка связи). Скопируйте готовый текст ниже или позвоните.",
    "form_where": "Куда подать: ближайший ОВД, махалля, центр занятости или my.gov.uz; в экстренных случаях 102, 103, 112.",
    "form_copy": "Скопировать текст заявки",
    "form_kind_line": "Заявка: {k}",
    "form_subject_line": "Тема: {s}",
    "extras_bottom": "Срочная медицинская помощь",
    "extras_help_title": "Службы с формой обращения",
    "service_site": "Официальный сайт",
    "video_official": "Официальный источник",
    "video_channel": "Канал",
    "video_open_yt": "Открыть на YouTube",
    "hero_img_alt": "Изображение весов правосудия",
    "exit_again": "Нажмите Esc ещё раз для выхода",
    "discard_title": "Закрыть заявление?",
    "discard_text": "Введённые вами данные не сохранятся и будут удалены.",
    "discard_ok": "Да, закрыть",
    "discard_cancel": "Продолжить",
    "lang_note": "Выбор языка запоминается на этом устройстве. «Быстрый выход» удаляет и его.",
    "nav_more": "Ещё",
    "page_home_title": "Главная",
    "noscript_title": "JavaScript отключён"
   },
   "law": {
    "updated": "ноябрь 2026",
    "disclaimer": "Это общая информация, составленная по открытым источникам в ноябре 2026 года, а не юридическая консультация. Законы меняются: проверьте официальный текст на lex.uz или проконсультируйтесь с юристом.",
    "topics": [
     {
      "key": "law_basics",
      "title": "Какой закон защищает",
      "text": "Закон № ЗРУ-561 от 2 сентября 2019 года «О защите женщин от притеснения и насилия» гарантирует пострадавшим государственную защиту. Личные данные пострадавшей и сообщившего о притеснении или насилии лица охраняются в порядке, установленном законом."
     },
     {
      "key": "protection_order",
      "title": "Что такое защитный ордер и как его получить",
      "text": "Защитный ордер выдают органы внутренних дел (инспектор профилактики); порядок определён постановлением Кабинета Министров № 3 от 4 января 2020 года. Ордер запрещает лицу, совершившему насилие, притеснять пострадавшую и совершать насилие, а также связываться с ней (косвенный контакт на работе и в учебных заведениях может быть исключением). Куда обратиться: ближайший орган внутренних дел, инспектор профилактики или 102."
     },
     {
      "key": "responsibility",
      "title": "Какая ответственность предусмотрена за насилие",
      "text": "Законом № ЗРУ-829 от 11 апреля 2023 года введена отдельная ответственность за семейное (бытовое) насилие: в Кодексе об административной ответственности (статья 59-2) и в Уголовном кодексе (статья 126-1). Общий принцип: при первом случае без тяжких последствий — административная ответственность; при повторности или серьёзном вреде здоровью — уголовная. Наказание (штраф, административный арест или лишение свободы) зависит от обстоятельств; в тяжёлых случаях возможно длительное лишение свободы. Точная часть статьи, размеры штрафов и сроки меняются: проверяйте на lex.uz."
     },
     {
      "key": "kinds",
      "title": "Виды насилия",
      "text": "Закон выделяет основные виды насилия: физическое, психологическое, сексуальное и экономическое. Это не только побои: постоянные унижения, запугивание, контроль над деньгами, запрет работать или учиться тоже могут быть насилием."
     },
     {
      "key": "children",
      "title": "Если пострадал и ребёнок",
      "text": "За семейное насилие в отношении ребёнка также установлена ответственность (Закон № ЗРУ-978 от 21 октября 2024 года). Если ребёнок в опасности, немедленно звоните 102."
     },
     {
      "key": "evidence",
      "title": "Как сохранить доказательства",
      "text": "Если безопасно: фотографии повреждений (с датой), справка о медосмотре, скриншоты угроз в сообщениях и звонках, имена свидетелей. Храните доказательства там, куда обидчик не доберётся (у доверенного человека или в отдельной учётной записи)."
     }
    ],
    "contacts": [
     {
      "title": "Орган внутренних дел и инспектор профилактики",
      "text": "102. Защитный ордер оформляется здесь. Заявление может быть письменным или устным; попросите документ или номер, подтверждающий приём заявления."
     },
     {
      "title": "Скорая медицинская помощь",
      "text": "103. При травмах пройдите медосмотр и сохраните справку."
     },
     {
      "title": "Единая диспетчерская служба",
      "text": "112. О притеснении или насилии можно сообщить и по этому номеру."
     },
     {
      "title": "Телефон доверия",
      "text": "1146 (короткий номер): приём обращений и информация (правовая, медико-психологическая) для женщин, столкнувшихся с притеснением и насилием. Телефон доверия Комитета по делам семьи и женщин: +998 71 202-10-59 (gov.uz). Номера могут меняться: проверяйте на официальных сайтах."
     },
     {
      "title": "Центры социальных услуг «Inson»",
      "text": "О притеснении и насилии можно сообщить в центр «Inson» или местному социальному работнику. Адрес и телефон уточните на ihma.uz или по номеру 1146."
     },
     {
      "title": "Махалля и Комитет по делам семьи и женщин",
      "text": "С председателем махалли и активистом по делам женщин свяжитесь в офисе махалли или через 1146."
     },
     {
      "title": "Центры реабилитации и адаптации женщин",
      "text": "В системе Национального агентства социальной защиты: временное убежище и социально-правовая помощь. Адрес и телефон уточните на ihma.uz или по номеру 1146."
     },
     {
      "title": "Прокуратура и суд",
      "text": "Для заявлений о нарушении закона и подачи исков. Адреса прокуратуры и суда в вашем регионе узнайте на my.gov.uz или по 102; онлайн-жалоба: pm.gov.uz."
     }
    ]
   },
   "portal": {
    "services": [
     {
      "key": "shelter",
      "title": "Защита от насилия",
      "summary": "Защитный ордер, безопасное место и срочная помощь",
      "intro": "Если оставаться дома опасно, можно найти временное безопасное место. По закону пострадавший может быть помещён в специальный центр на срок до шести месяцев (уточните порядок).",
      "calls": [
       "102",
       "112",
       "1146"
      ],
      "items_title": "Безопасное место и подготовка",
      "items": [
       {
        "title": "Центры реабилитации",
        "what": "Региональные центры в системе Национального агентства социальной защиты дают временное проживание, психологическую и социально-правовую помощь.",
        "where": "Направление — через 102, 112, 1146, орган внутренних дел, махаллю. Адрес и телефон: через 1146 или ihma.uz."
       },
       {
        "title": "Временно у родственников или друзей",
        "what": "Уйдите к доверенному человеку, лучше заранее договориться. Не выбирайте место, о котором знает обидчик.",
        "where": "Заранее поговорите с доверенным человеком."
       },
       {
        "title": "План безопасности",
        "what": "Кодовое слово, путь выхода, заряд телефона, порядок ухода с детьми и адрес ближайшего отдела внутренних дел — заранее.",
        "where": "Ближайший отдел найдите в разделе «Карта»."
       }
      ],
      "lists": [
       {
        "title": "Список «тревожного чемоданчика»",
        "items": [
         "Паспорт/ID-карта и свидетельства о рождении детей",
         "Свидетельство о браке и копии других важных документов",
         "Наличные и банковская карта",
         "Лекарства и медицинские справки",
         "Телефон, зарядка и power bank",
         "Ключи и одежда на один-два дня",
         "Необходимые вещи для детей",
         "Телефоны близких на бумаге"
        ]
       }
      ],
      "links": [
       {
        "title": "Найти ближайший отдел на карте",
        "route": "map"
       }
      ],
      "notes": [],
      "process_title": "Порядок обращения",
      "process": [
       "При опасности звоните 102 или 112; по возможности уйдите в безопасное место.",
       "Позвоните на 1146 и запросите направление на размещение.",
       "Подайте заявление через орган внутренних дел или махаллю: они направят в реабилитационный центр.",
       "Возьмите документы и необходимые вещи («тревожный чемоданчик»).",
       "Точный адрес центра и порядок приёма сообщаются по направлению."
      ],
      "privacy_note": "В целях безопасности точные адреса убежищ публично не размещаются: порядок обращения, направление и маршрут сообщат по 1146, 112 или в органе внутренних дел. Ниже можно найти ближайший ОВД на карте.",
      "map_btn": "Найти ближайший ОВД на карте",
      "regions_btn": "Региональный справочник",
      "videos": [
       "2lMYU6zUe-8",
       "6W2-qkOZIws",
       "34sk-uNsHqk",
       "ta0_X5EFiCA",
       "QGnoc1Kvj1Q"
      ],
      "videos_title": "Видео по теме (YouTube)"
     },
     {
      "key": "psychology",
      "title": "Психологическая помощь",
      "summary": "Стресс, душевное давление и консультация",
      "intro": "Страх, стыд, усталость и тревога — естественные чувства в такой ситуации. Вы не виноваты. Ниже — виды помощи и способы восстановления, которые можно применить уже сегодня.",
      "calls": [
       "1146",
       "103",
       "112"
      ],
      "crisis": "Если вы думаете о том, чтобы причинить себе вред или уйти из жизни, не оставайтесь одни: немедленно позвоните 103 или 112, обратитесь на 1146 и скажите близкому человеку.",
      "items_title": "Виды помощи и восстановление",
      "items": [
       {
        "title": "Первая помощь: успокоиться",
        "what": "Дышите медленно: вдох 4 секунды, выдох 6 секунд, 5 раз. Затем 5-4-3-2-1: увидьте 5 предметов, коснитесь 4, услышьте 3 звука, почувствуйте 2 запаха, 1 вкус.",
        "where": "Где угодно, прямо сейчас."
       },
       {
        "title": "Телефон доверия и разговор с психологом",
        "what": "Анонимный разговор и консультация специалиста.",
        "where": "1146; психологи центров «Inson»; реабилитационные центры. Контакты центра: ihma.uz или 1146."
       },
       {
        "title": "Доверенный человек и группа поддержки",
        "what": "Расскажите о ситуации одному доверенному человеку. Общение с людьми в похожей ситуации уменьшает чувство одиночества.",
        "where": "Родственник, друг, активист махалли по делам женщин; центры «Inson»."
       },
       {
        "title": "Сон, питание, движение",
        "what": "Восстановление начинается с тела: сон в одно и то же время, 3 приёма пищи, вода, 15–20 минут ходьбы.",
        "where": "Каждый день, маленькими шагами."
       },
       {
        "title": "Не вините себя",
        "what": "За насилие отвечает только тот, кто его совершил. Мысли «почему я терпела» и «я виновата» естественны, но неверны.",
        "where": "Над этими мыслями можно работать на приёме у психолога."
       },
       {
        "title": "Границы и план безопасности",
        "what": "Договоритесь с доверенным человеком о «кодовом слове», соберите документы и деньги в одном месте, заранее определите, куда можно уйти при опасности.",
        "where": "См. раздел «Временное убежище»."
       },
       {
        "title": "Помощь детям",
        "what": "Дети, видевшие насилие, могут испытывать тревогу, страх и агрессию. Им помогает детский психолог.",
        "where": "Детский психолог (центр «Inson», поликлиника); телефон доверия по защите детей 1246 (проверьте в официальном источнике)."
       },
       {
        "title": "Когда нужно обратиться к специалисту",
        "what": "Если дольше 2 недель держатся: бессонница, панические атаки, сильная тревога, резкое изменение аппетита, постоянная печаль.",
        "where": "Поликлиника (психолог/врач), центр «Inson», 1146."
       }
      ],
      "videos_title": "Видео и аудио для спокойствия (YouTube)",
      "videos": [
       "B5aD5_oGiNc",
       "0seipZ1zqZg",
       "tBGp002FJNU",
       "sjC3AXIDYyU"
      ],
      "anon_chat": true,
      "tips_title": "5 практических способов снизить стресс",
      "tips": [
       {
        "title": "Медленное дыхание",
        "text": "Вдох 4 секунды, выдох 6 секунд. Повторите 5 раз."
       },
       {
        "title": "Метод 5-4-3-2-1",
        "text": "Увидьте 5 предметов, коснитесь 4, услышьте 3 звука, почувствуйте 2 запаха и 1 вкус."
       },
       {
        "title": "Расслабление мышц",
        "text": "Напрягите каждую группу мышц на 5 секунд, затем расслабьте: ноги, живот, руки, плечи, лицо."
       },
       {
        "title": "Короткая прогулка",
        "text": "Сделайте перерыв на 10–15 минут, выпейте воды, по возможности выйдите на свежий воздух."
       },
       {
        "title": "Записать мысли",
        "text": "Запишите тревоги, затем разделите на «что я могу решить сегодня» и «что не в моих силах»."
       }
      ],
      "tips_note": "Если состояние ухудшается или длится дольше 2 недель, обратитесь к психологу или на 1146."
     },
     {
      "key": "legal",
      "title": "Юридическая консультация",
      "summary": "Помощь в защите ваших прав",
      "intro": "Насилие и притеснение могут коснуться любого человека независимо от пола. Ниже — 10 основных видов правовой помощи и куда за каждой обращаться. Законы и порядок меняются: проверяйте на lex.uz или у юриста.",
      "calls": [
       "102",
       "112",
       "1146"
      ],
      "items_title": "10 видов правовой помощи и куда обращаться",
      "items": [
       {
        "title": "Защитный ордер",
        "what": "Официальный документ, запрещающий обидчику приближаться к вам, связываться и притеснять вас. Ордер выдаётся на срок до 30 дней, срок может быть продлён.",
        "where": "Ближайший орган внутренних дел, инспектор профилактики, 102 или 112."
       },
       {
        "title": "Заявление о насилии",
        "what": "Сообщение о происшествии и просьба принять меры. Получите документ или номер, подтверждающий приём заявления.",
        "where": "102, 112 или орган внутренних дел; за консультацией — 1146."
       },
       {
        "title": "Медосмотр и фиксация травм",
        "what": "Фиксация травм и состояния здоровья в медицинском документе: позже это важное доказательство.",
        "where": "Ближайшая больница или поликлиника (103). Орган внутренних дел может выдать направление на судебно-медицинскую экспертизу."
       },
       {
        "title": "Сохранение доказательств",
        "what": "Фотографии с датой, скриншоты угроз и звонков, аудиозаписи, имена свидетелей.",
        "where": "Храните у доверенного человека или в отдельной учётной записи; приложите к заявлению."
       },
       {
        "title": "Расторжение брака (развод)",
        "what": "Если нет общих несовершеннолетних детей и обе стороны согласны — в органе ЗАГС (ФХДЁ); иначе рассматривается в суде. Порядок и сроки могут меняться.",
        "where": "Отдел ЗАГС (ФХДЁ) или районный (городской) суд по гражданским делам. Порядок проверьте на gov.uz."
       },
       {
        "title": "Алименты и вопросы детей",
        "what": "Место жительства ребёнка, алименты и порядок общения с ребёнком определяются через суд.",
        "where": "Суд; орган опеки и попечительства (хокимият/махалля). Исполнение решения — бюро принудительного исполнения."
       },
       {
        "title": "Жилищные и имущественные права",
        "what": "Защита от незаконного выселения и раздел общего имущества.",
        "where": "Суд; хокимият или махалля; консультация юриста."
       },
       {
        "title": "Притеснение на работе и трудовые права",
        "what": "Жалоба на невыплату зарплаты, незаконное увольнение, дискриминацию и притеснение.",
        "where": "Территориальная трудовая инспекция, суд, прокуратура, вышестоящий орган работодателя."
       },
       {
        "title": "Возмещение вреда и морального ущерба",
        "what": "Требование компенсации за травмы, лечение, испорченное имущество и моральный вред.",
        "where": "Суд (гражданский иск в уголовном деле или отдельный иск)."
       },
       {
        "title": "Бесплатная юридическая помощь и жалобы",
        "what": "Для пострадавших от насилия вводится механизм юридической помощи за счёт государства; адвокатские образования тоже могут давать бесплатные консультации. Жалобы: прокуратура, Омбудсман, Виртуальная приёмная Президента.",
        "where": "Центры реабилитации женщин и детей, центры «Inson», адвокатские образования, прокуратура. Уточните действующий порядок."
       }
      ],
      "videos_title": "Видеоуроки (YouTube)",
      "videos": [
       "DfswjOCL5WE",
       "XKFvU-b8Wiw",
       "sxM4XoxnRE4",
       "uTEM3rwPcnU",
       "8IV-Jm78j4Y",
       "2lMYU6zUe-8"
      ],
      "notes": [
       "К Омбудсману (Уполномоченному Олий Мажлиса по правам человека) и в Виртуальную приёмную Президента можно обратиться через официальные сайты. Официальные сайты: ombudsman.uz (Омбудсман) и pm.gov.uz (Виртуальная приёмная Президента)."
      ],
      "show_law": true,
      "officials_title": "Официальные контакты: к кому обращаться",
      "officials": [
       {
        "title": "Орган внутренних дел и инспектор профилактики",
        "text": "Защитный ордер и приём заявлений. Контакты инспектора профилактики вашей махалли узнайте в офисе махалли или по 102.",
        "call": "102"
       },
       {
        "title": "Единая диспетчерская служба",
        "text": "Единый номер для чрезвычайных ситуаций.",
        "call": "112"
       },
       {
        "title": "Телефон доверия",
        "text": "Консультация и направление при притеснении и насилии.",
        "call": "1146"
       },
       {
        "title": "Прокуратура",
        "text": "Жалобы на нарушения закона: Виртуальная приёмная Президента; адрес региональной прокуратуры уточните на my.gov.uz.",
        "url": "https://pm.gov.uz"
       },
       {
        "title": "Омбудсман",
        "text": "Обращения и жалобы по правам человека.",
        "url": "https://ombudsman.uz"
       }
      ],
      "laws_title": "Основные нормы закона (кратко)",
      "laws": [
       {
        "title": "ЗРУ-561 (2019): защита женщин от притеснения и насилия",
        "text": "Определяет защитный ордер, конфиденциальность данных сообщившего лица и обязанности госорганов."
       },
       {
        "title": "Защитный ордер",
        "text": "Выдаётся органом внутренних дел; запрещает обидчику приближаться, связываться и притеснять. Выдаётся на срок до 30 дней и может быть продлён."
       },
       {
        "title": "КоАО, статья 59-2",
        "text": "Административная ответственность за семейное насилие (обычно первый случай без тяжких последствий)."
       },
       {
        "title": "УК, статья 126-1",
        "text": "Уголовная ответственность за семейное насилие (повторность или тяжкие последствия). Вид и срок наказания зависят от обстоятельств."
       },
       {
        "title": "ЗРУ-829 (2023) и ЗРУ-978 (2024)",
        "text": "Изменения, введшие ответственность за семейное насилие и охватившие насилие в отношении ребёнка."
       }
      ],
      "laws_note": "Номера и содержание статей могут меняться: проверяйте официальный текст на lex.uz. Это не юридическая консультация.",
      "form": "legal",
      "form_btn": "Подготовить заявление (по шагам)"
     },
     {
      "key": "housing",
      "title": "Экономическая поддержка",
      "summary": "Жилищная субсидия и материальная помощь",
      "intro": "Для молодых семей и нуждающихся граждан могут действовать государственные субсидии или льготные ипотечные программы. Условия часто меняются: уточняйте их в махалле, отделении банка или на официальном сайте.",
      "calls": [],
      "lists": [
       {
        "title": "Обычно нужные документы (в зависимости от программы)",
        "items": [
         "Паспорт или ID-карта",
         "Свидетельство о браке (если есть)",
         "Свидетельства о рождении детей",
         "Справка махалли о составе семьи",
         "Справка о доходах или месте работы",
         "Документ о нуждаемости в жилье или отсутствии жилья",
         "Банковская анкета и заявление",
         "Документ, подтверждающий первоначальный взнос, если он есть"
        ]
       },
       {
        "title": "Шаги",
        "items": [
         "1. Узнайте условия программы в махалле, банке или на официальном сайте.",
         "2. Соберите документы и сделайте копии.",
         "3. Подайте заявку в банк или соответствующий орган.",
         "4. Сохраните номер, подтверждающий приём заявки.",
         "5. Следите за результатом; при отказе запросите причину письменно."
        ]
       }
      ],
      "notes": [
       "Совет: если вы одинокий родитель или семья, вышедшая из ситуации насилия, социальный работник (центр «Inson») может рассказать о дополнительных льготах. Условия программы и текст решения: lex.uz и my.gov.uz; заявка: махалля или отделение банка в вашем регионе."
      ],
      "types_title": "Виды субсидий",
      "types": [
       {
        "title": "Субсидия по ипотечному кредиту",
        "text": "Государство покрывает часть первоначального взноса и процентов. В 2026 году заявки принимаются с 16 марта."
       },
       {
        "title": "Жилищная субсидия для отдельных категорий",
        "text": "Для отдельных категорий действует особый порядок (например, медработники, учителя высшей категории, работники культуры и искусства). Сроки подачи объявляются отдельно."
       },
       {
        "title": "Субсидия по целевым ипотечным депозитам",
        "text": "Механизм субсидий для тех, кто заранее накапливает средства на жильё."
       }
      ],
      "requirements_title": "Предъявляемые требования",
      "requirements": [
       "У заявителя и супруга(и) по республике не должно быть жилья на праве собственности.",
       "Установленный балл по социальным критериям (для ипотечной субсидии в марте 2026 года — 30 и выше).",
       "Средний месячный доход в пределах установленных социальных критериев.",
       "Требования по банковской системе и кредитной истории: точные условия уточняйте в банке.",
       "Заявка: через Центр государственных услуг, мобильное приложение myGov или портал my.gov.uz.",
       "Условия и сроки меняются: проверяйте на my.gov.uz и lex.uz."
      ],
      "service_url": "https://my.gov.uz/uz/service/325",
      "service_btn": "Заявка: услуга на my.gov.uz (ипотечная субсидия)",
      "videos": [
       "7UQmHWO-UD8",
       "E9u2NVjaExg",
       "XR41Eyk0W5k",
       "Kf1hoDHJE7k",
       "PxbcMygCEHE"
      ],
      "videos_title": "Видео по теме (YouTube)"
     },
     {
      "key": "jobs",
      "title": "Трудоустройство",
      "summary": "Помощь в поиске работы, резюме и вакансии",
      "intro": "Чтобы найти работу, сначала подготовьте короткое и чёткое резюме, затем изучите вакансии и организации, которые помогают.",
      "calls": [],
      "lists": [
       {
        "title": "Составление резюме (CV): 7 шагов",
        "items": [
         "Укажите имя, фамилию и телефон (точный адрес указывать не обязательно).",
         "Цель: на какую должность вы претендуете (1 строка).",
         "Опыт работы: начиная с последнего. Если официальной работы не было, укажите домашние и общественные дела.",
         "Образование, курсы и сертификаты.",
         "Навыки: языки, компьютер, шитьё, кулинария и т. д.",
         "Не больше 1 страницы, без ошибок и конкретно.",
         "Сохраните файл в PDF и проверьте, что он открывается на телефоне."
        ]
       },
       {
        "title": "Подготовка к собеседованию",
        "items": [
         "Потратьте 5 минут на изучение компании.",
         "Подготовьте короткий рассказ о себе на 1 минуту.",
         "Задайте вопросы о зарплате, графике и договоре."
        ]
       },
       {
        "title": "Организации, которые помогают",
        "items": [
         "Центры занятости (Агентство труда): поиск работы и обучение профессии. Контакты центра: ihma.uz или 1146.",
         "Центры социальных услуг «Inson»: социальный работник может дать направление.",
         "Махалля и активист по делам женщин: информация о местных вакансиях.",
         "Телефон доверия 1146: направление в организации."
        ]
       }
      ],
      "cv": {
       "title": "Образец резюме",
       "text": "ИМЯ ФАМИЛИЯ\nТелефон: [ваш номер]\n\nЦЕЛЬ\n[Название должности]\n\nОПЫТ РАБОТЫ\n[Годы] - [Место/Должность]: [что делали, 1-2 строки]\n\nОБРАЗОВАНИЕ И КУРСЫ\n[Год] - [Учреждение/Курс]\n\nНАВЫКИ\n[Языки, компьютер, шитьё, кулинария...]"
      },
      "links_title": "Источники вакансий",
      "links": [
       {
        "title": "hh.uz: вакансии",
        "url": "https://hh.uz",
        "note": "Сайт вакансий. Проверьте сайт самостоятельно."
       },
       {
        "title": "ish.mehnat.uz: государственный портал вакансий",
        "url": "https://ish.mehnat.uz",
        "note": "Адрес мог измениться: проверьте в официальном источнике."
       }
      ],
      "notes": [
       "Предупреждение: остерегайтесь объявлений, где просят деньги вперёд, требуют отправить копию паспорта в сомнительное место или обещают «лёгкий и большой доход»."
      ],
      "form": "job",
      "sectors_title": "Выберите сферу и оставьте заявку",
      "sectors": [
       "Торговля и сфера услуг",
       "Образование и воспитание детей",
       "Здравоохранение и уход",
       "Швейное дело и текстиль",
       "Пищевая отрасль и общепит",
       "Сельское хозяйство",
       "Офис и бухгалтерия",
       "IT и дизайн",
       "Бьюти-услуги",
       "Строительство и ремонт",
       "Транспорт и логистика",
       "Ремесло"
      ],
      "videos": [
       "vjKI-Bmk0mU",
       "SucS802rlfs",
       "5uVDIJMudOs"
      ],
      "videos_title": "Видео по теме (YouTube)"
     },
     {
      "key": "courses",
      "title": "Профессиональные курсы",
      "summary": "10 профессий, видеоуроки и заявка",
      "intro": "Собственный доход открывает путь к свободе. 10 самых популярных направлений: у каждого есть ссылка на видеоуроки и подсказка, куда подать заявку.",
      "calls": [],
      "items_title": "10 самых популярных профессий",
      "apply": true,
      "items": [
       {
        "title": "Шитьё и раскрой",
        "what": "Пошив и ремонт одежды, работа на заказ. Можно начать из дома.",
        "where": "Центр занятости, центры профессионального обучения, махалля или центр «Inson». Адрес и телефон уточните на ihma.uz или по номеру 1146.",
        "video": "gbM7QzRrwIE"
       },
       {
        "title": "IT и графический дизайн",
        "what": "Дизайн, веб-страницы и компьютерные навыки; возможна удалённая работа.",
        "where": "Центр занятости, центры профессионального обучения, махалля или центр «Inson». Адрес и телефон уточните на ihma.uz или по номеру 1146.",
        "video": "y8hgPeIlkXY"
       },
       {
        "title": "Парикмахерское дело и бьюти-услуги",
        "what": "Стрижки, маникюр, основы косметологии; работа с постоянными клиентами.",
        "where": "Центр занятости, центры профессионального обучения, махалля или центр «Inson». Адрес и телефон уточните на ihma.uz или по номеру 1146.",
        "video": "_LmoCPkOFEk"
       },
       {
        "title": "Кулинария и кондитерское дело",
        "what": "Приготовление блюд, тортов и сладостей на заказ; удобно для малого бизнеса.",
        "where": "Центр занятости, центры профессионального обучения, махалля или центр «Inson». Адрес и телефон уточните на ihma.uz или по номеру 1146.",
        "video": "PY6dFDRvxXE"
       },
       {
        "title": "Бухгалтерия и 1С",
        "what": "Учёт, налоговая отчётность и программа 1С; востребовано в малых предприятиях.",
        "where": "Центр занятости, центры профессионального обучения, махалля или центр «Inson». Адрес и телефон уточните на ihma.uz или по номеру 1146.",
        "video": "TIaHrAS9Nq4"
       },
       {
        "title": "Онлайн-торговля и маркетинг (SMM)",
        "what": "Продажа товаров на маркетплейсах и в соцсетях, работа с клиентами.",
        "where": "Центр занятости, центры профессионального обучения, махалля или центр «Inson». Адрес и телефон уточните на ihma.uz или по номеру 1146.",
        "video": "aiXbe4ZlQkI"
       },
       {
        "title": "Ремесло (вышивка, гончарное дело, вязание)",
        "what": "Традиционные ремёсла: продажа как подарки и сувениры, изделия для туристов.",
        "where": "Центр занятости, центры профессионального обучения, махалля или центр «Inson». Адрес и телефон уточните на ihma.uz или по номеру 1146.",
        "video": "bNwvF-AWXk4"
       },
       {
        "title": "Иностранные языки и перевод",
        "what": "Английский, русский и другие языки: преподавание, перевод, работа с клиентами.",
        "where": "Центр занятости, центры профессионального обучения, махалля или центр «Inson». Адрес и телефон уточните на ihma.uz или по номеру 1146.",
        "video": "V98sNMEy3wE"
       },
       {
        "title": "Воспитатель и уход за детьми",
        "what": "Помощник воспитателя, няня, работа с детьми; есть спрос на рынке труда.",
        "where": "Центр занятости, центры профессионального обучения, махалля или центр «Inson». Адрес и телефон уточните на ihma.uz или по номеру 1146.",
        "video": "SLZcrwp5zLI"
       },
       {
        "title": "Агробизнес (теплица, овощи, цветы)",
        "what": "Выращивание и продажа овощей и цветов на приусадебном участке или в теплице.",
        "where": "Центр занятости, центры профессионального обучения, махалля или центр «Inson». Адрес и телефон уточните на ihma.uz или по номеру 1146.",
        "video": "cULMpX4ezS0"
       }
      ],
      "notes": [],
      "form": "course",
      "videos": [
       "9VweHLVxzeE",
       "O81iPt4YX3g",
       "Q-pLA3RPvwo",
       "Uq0zKR5RGrw",
       "pwbY8Tcbyqs"
      ],
      "videos_title": "Видео по теме (YouTube)"
     }
    ],
    "extra": [
     {
      "title": "Центры социальных услуг «Inson»",
      "text": "Социальный работник, психолог и служба направления. Контакты центра: ihma.uz или 1146."
     },
     {
      "title": "Центры реабилитации женщин и детей",
      "text": "Временное проживание, психологическая и социально-правовая помощь."
     },
     {
      "title": "Прокуратура и суд",
      "text": "Жалобы на нарушения закона и иски."
     },
     {
      "title": "Материальная помощь",
      "text": "Социальные пособия и материальная помощь запрашиваются через махаллю. Условия уточните в махалле."
     },
     {
      "title": "Цифровая безопасность",
      "text": "Смените пароли, отключите передачу геолокации; при шантаже или слежке обратитесь на 102 и сохраните доказательства."
     }
    ],
    "blog": [
     {
      "title": "Как составить план безопасности",
      "text": "План безопасности помогает действовать без раздумий в момент опасности. Выберите доверенного человека и договоритесь о кодовом слове. Соберите документы, деньги и лекарства в одном месте. Заранее знайте, куда идти и каким путём. Если есть дети, научите их простому правилу: при опасности идти к соседям. Храните план там, где обидчик его не увидит."
     },
     {
      "title": "Защитный ордер: шаг за шагом",
      "text": "1) Если безопасно, запишите произошедшее и сохраните доказательства. 2) Обратитесь в ближайший орган внутренних дел или к инспектору профилактики; можно позвонить на 102 или 112. 3) Попросите номер или документ, подтверждающий приём заявления. 4) Если ордер выдан, храните копию и у доверенного человека. 5) При нарушении ордера немедленно сообщите на 102. Порядок может меняться: проверяйте на lex.uz."
     },
     {
      "title": "Восстановление: первые 7 дней",
      "text": "В первые дни цель небольшая: быть в безопасности, спать, есть и пить воду. Каждый день гуляйте 15 минут. Поговорите с одним доверенным человеком. Не проводите много времени в новостях и соцсетях. Слабость — это не слабость характера, а защитная реакция организма. В течение недели свяжитесь с психологом или 1146."
     }
    ],
    "about": {
     "text": [
      "Ochiq Muloqot — платформа цифровой безопасности и социальной помощи для людей, столкнувшихся с насилием, притеснением, психологическим давлением и жизненными трудностями. Проект рассчитан в равной степени на женщин и мужчин.",
      "Мы даём анонимную правовую информацию, психологическую поддержку, помощь в поиске временного убежища, а также практическую помощь в обучении профессии, поиске работы и получении жилищных субсидий."
     ],
     "goals_title": "Наши цели",
     "goals": [
      "Ставить безопасность и конфиденциальность на первое место",
      "Давать надёжную информацию и направлять по верным адресам",
      "Помогать экономической независимости: профессия, работа, жильё",
      "Никого не осуждать и не оставлять одного"
     ],
     "honest_title": "Чего мы не делаем",
     "honest": "Сайт не отправляет автоматический сигнал в полицию. Формы заявок передают данные, только если подключён сервер приёма заявок; иначе ничего не отправляется. При опасности звоните 102 или 112."
    },
    "call_labels": {
     "102": "Полиция",
     "103": "Скорая помощь",
     "112": "Единая диспетчерская",
     "1146": "Телефон доверия",
     "1246": "Защита детей"
    },
    "sources_title": "Официальные источники",
    "sources": [
     {
      "url": "https://my.gov.uz",
      "title": "my.gov.uz",
      "note": "Единый портал интерактивных государственных услуг"
     },
     {
      "url": "https://lex.uz",
      "title": "lex.uz",
      "note": "Национальная база данных законодательства Узбекистана"
     },
     {
      "url": "https://ihma.uz",
      "title": "ihma.uz",
      "note": "Национальное агентство социальной защиты: центры «Inson»"
     },
     {
      "url": "https://pm.gov.uz",
      "title": "pm.gov.uz",
      "note": "Виртуальная приёмная Президента"
     },
     {
      "url": "https://ombudsman.uz",
      "title": "ombudsman.uz",
      "note": "Уполномоченный Олий Мажлиса по правам человека (Омбудсман)"
     }
    ],
    "extra_other_title": "Другие полезные службы",
    "extra_groups": [
     {
      "key": "care",
      "title": "Медицинская помощь и защита детей",
      "intro": "В экстренной ситуации не заполняйте заявку: звоните сразу. Форма предназначена для неэкстренных обращений.",
      "bottom_call": "103",
      "items": [
       {
        "key": "medical",
        "form": "medical",
        "title": "Медицинская помощь",
        "text": "Травмы, приём гинеколога, травматолога или психиатра. В экстренных случаях звоните 103.",
        "calls": [
         "103"
        ]
       },
       {
        "key": "child",
        "form": "child",
        "title": "Защита детей",
        "text": "Если ребёнок в опасности или пострадал от насилия. Немедленно звоните 102 или на детский телефон доверия 1246 (проверьте в официальном источнике).",
        "calls": [
         "102",
         "1246"
        ]
       }
      ],
      "videos": [
       "CQvn4yjceJQ",
       "u68tS2Zc1ts",
       "SLZcrwp5zLI",
       "VXOrUNDHkbk"
      ]
     },
     {
      "key": "support",
      "title": "Занятость, махалля, Омбудсман и юридические клиники",
      "intro": "Опишите своё обращение: мы подскажем, куда его можно направить.",
      "bottom_call": "",
      "items": [
       {
        "key": "employment",
        "form": "support",
        "title": "Центры занятости",
        "text": "Поиск работы, обучение профессии и социальная помощь. Обращаться можно и через my.gov.uz.",
        "calls": [],
        "url": "https://my.gov.uz"
       },
       {
        "key": "mahalla",
        "form": "support",
        "title": "Махалля",
        "text": "Связь с председателем махалли, активистом по делам женщин и инспектором профилактики; материальная помощь и социальные вопросы.",
        "calls": [
         "1146"
        ]
       },
       {
        "key": "ombudsman",
        "form": "support",
        "title": "Омбудсман",
        "text": "Обращения и жалобы по правам человека через официальный сайт.",
        "calls": [],
        "url": "https://ombudsman.uz"
       },
       {
        "key": "clinics",
        "form": "support",
        "title": "Юридические клиники",
        "text": "Юридические клиники университетов и НКО могут давать бесплатные консультации; список ищите на my.gov.uz и сайтах университетов.",
        "calls": []
       }
      ],
      "videos": [
       "5uVDIJMudOs",
       "vjKI-Bmk0mU",
       "ta0_X5EFiCA"
      ]
     }
    ],
    "extras_disclaimer": "Страница «Дополнительные виды помощи» даёт общую информацию и не заменяет консультацию специалиста.",
    "extras_tagline": "Эти службы открывают диалог и новые возможности и обеспечивают связь через телефоны доверия.",
    "page_videos": {
     "home": [
      "2lMYU6zUe-8",
      "B5aD5_oGiNc",
      "DfswjOCL5WE",
      "7UQmHWO-UD8"
     ],
     "help": [
      "ta0_X5EFiCA",
      "6W2-qkOZIws",
      "CQvn4yjceJQ",
      "5uVDIJMudOs"
     ],
     "blog": [
      "34sk-uNsHqk",
      "h-pbf6-sDJc",
      "_5FZNKpUn10",
      "VXOrUNDHkbk"
     ],
     "map": [
      "ta0_X5EFiCA",
      "2lMYU6zUe-8"
     ],
     "about": [
      "QGnoc1Kvj1Q",
      "34sk-uNsHqk"
     ]
    },
    "page_videos_title": "Видео по теме (YouTube)"
   }
  },
  "en": {
   "ui": {
    "nav_main_aria": "Main menu",
    "nav_map": "Map",
    "footer_note": "This page gives general information and does not replace advice from a specialist.",
    "quick_exit_aria": "Leave the page quickly",
    "lang_label": "Language",
    "home": "Home",
    "back_home": "Back to the home page",
    "map_title": "Nearest police stations",
    "privacy_label": "About privacy:",
    "map_privacy": "your location is not sent to our server and is not stored. To find nearby police stations, approximate coordinates (accurate to about 100 m) are sent to an open map service (OpenStreetMap / Overpass), and to OSRM when a route is drawn. If someone else uses your phone, they may see the browser history: use the \"Quick exit\" button if needed.",
    "btn_locate": "Find my location (GPS)",
    "btn_clear": "Clear",
    "mode_label": "Route type (for Google Maps)",
    "mode_driving": "By car",
    "mode_walking": "On foot",
    "mode_transit": "Public transport",
    "map_aria": "Map",
    "results_aria": "Nearest police stations",
    "map_footnote": "Map data is contributed by OpenStreetMap users and may be incomplete. Distance is measured in a straight line. If in doubt, call 102.",
    "status_initial": "Turn on GPS or pick a place on the map.",
    "locating": "Finding your location...",
    "err_insecure": "GPS only works over HTTPS (a secure connection). Pick a place on the map.",
    "err_nogeo": "Your browser does not support GPS. Pick a place on the map.",
    "err_default": "Could not determine your location. Pick a place on the map.",
    "err_denied": "GPS permission was denied. Allow it in your browser settings or pick a place on the map.",
    "err_timeout": "GPS did not respond (timed out). Try again or pick a place on the map.",
    "you_are_here": "You are here",
    "searching": "Searching for nearby police stations...",
    "err_overpass": "Could not connect to the map service. Check your internet and try again, or call 102.",
    "none_found": "No police station found on the map within 30 km (data may be incomplete). Call 102.",
    "pick_hint": "Click your location on the map.",
    "pick_active": "Click a place on the map...",
    "pick_btn": "Pick a place on the map",
    "none_short": "Nothing found. Call 102.",
    "found": "Found the {n} nearest. Press a button for directions.",
    "unnamed": "Police station (no name listed)",
    "approx_km": "About {d} km (in a straight line)",
    "route_btn": "Show the route on the map",
    "gmaps_btn": "Directions in Google Maps",
    "call": "Call: {phone}",
    "routing": "Calculating the route...",
    "route_ok": "By car about {km} km, {min} min. For exact directions use the Google Maps button.",
    "route_fail": "Could not draw the route. Use the Google Maps button.",
    "skip_link": "Skip to content",
    "nav_home": "Home",
    "nav_help": "Help types",
    "nav_about": "About us",
    "tagline": "You are not alone!",
    "about_title": "About the project",
    "map_load_fail": "Could not load the map library. Check your internet.",
    "footer_tagline": "Help is a new opportunity!",
    "nav_legal": "Legal advice",
    "nav_blog": "Blog",
    "menu_btn": "Menu",
    "bot_connect": "Telegram bot",
    "hero_title2": "Ochiq Muloqot — help for everyone!",
    "hero_lead2": "We are with you in cases of violence, harassment, psychological pressure, legal problems and life difficulties.",
    "audience": "This project is designed equally for women and men.",
    "private_btn2": "Anonymous request",
    "listen": "We are always ready to listen!",
    "together": "Together we will overcome!",
    "services_title2": "Help services",
    "back_help": "Back to help types",
    "what_label": "What it is:",
    "where_label": "Where to apply:",
    "video_privacy": "YouTube is saved in your watch history: for safety use your browser's private (incognito) mode. Videos belong to third-party channels: check the content yourself.",
    "apply_note": "The \"Apply\" button opens a form. The form sends data only if an application server is connected; otherwise you get a prepared text that you submit yourself.",
    "anon_chat": "Anonymous chat (Telegram bot)",
    "anon_note": "The bot is not a professional psychologist: it gives information and refers you to specialists.",
    "blog_title": "Blog: useful articles",
    "footer_contacts": "Contacts",
    "footer_numbers": "Helplines",
    "sos_btn": "SOS: I need help",
    "sos_title": "Urgent help (SOS)",
    "sos_disclaimer": "IMPORTANT: this button does NOT send an automatic signal to the police. Call 102 or 112 right now, then send your location using the link below.",
    "sos_share": "Send your location:",
    "sos_msg": "I need help! My location: {link}",
    "sos_copy": "Copy the link",
    "sos_locating": "SOS: finding your location...",
    "sos_no_location": "Could not determine your location. Call 102 or 112 anyway.",
    "sos_coords": "Coordinates: {c}",
    "map_auto": "When the map opens, your location is requested automatically: allow access in your browser.",
    "map_ext": "When the map opens, the library loads from jsDelivr and tiles from OpenStreetMap.",
    "exit_cta": "Quick exit and clear",
    "exit_sub": "The site cannot delete browser history",
    "privacy_card_title": "Privacy protection",
    "privacy_card_text": "If you do not submit a request, no data is collected",
    "cv_copy": "Copy the template",
    "hl_label_helpline": "Helpline",
    "hl_sub_1146": "(violence and harassment)",
    "hl_label_emergency": "Urgent help",
    "hl_sub_112": "(emergencies)",
    "law_basics_title": "Key information about the law",
    "law_contacts_title": "Who you can contact",
    "page_not_found": "Page not found",
    "alt_audience_note": "The law mainly protects women, but anyone can face violence: for help contact 102/112 and a lawyer.",
    "contact_cta": "Quick contact",
    "contact_title": "Quick contact and helplines",
    "contact_intro": "Call the numbers below: you do not need to enter any data on the site.",
    "close": "Close",
    "our_line": "Our line",
    "copy_aria": "Copy: {v}",
    "toast_copied": "Copied: {v}",
    "toast_copy_fail": "Could not copy: select it manually.",
    "videos_load": "Load video previews",
    "videos_load_note": "When pressed, previews are loaded from YouTube servers (an external request).",
    "video_direct": "Video",
    "video_search": "Search",
    "video_lang_uz": "Video in Uzbek",
    "regions_title": "Regional directory (fallback)",
    "regions_intro": "If the map finds nothing or the internet is slow: choose your region.",
    "region_label": "Region",
    "region_pick": "Choose a region",
    "region_center": "Regional centre: {c}",
    "region_helplines": "Nationwide helplines",
    "region_police": "Police station",
    "region_inson": "\"Inson\" social service centre",
    "region_police_how": "Nearest police station: call 102 or search on the map.",
    "region_inson_how": "Find the address and phone on ihma.uz or via 1146.",
    "region_map_btn": "Show police stations on the map",
    "region_g_police": "Google Maps: find police",
    "region_g_inson": "Google Maps: \"Inson\" centre",
    "region_marker": "Regional centre",
    "region_suggest": "The region closest to you was selected.",
    "oneid_title": "Sign in with OneID (optional)",
    "oneid_panel": "Optional sign-in for checking the status of an official request or applying for courses. Signing in is never required for ordinary use or SOS services.",
    "oneid_btn": "Sign in with OneID",
    "oneid_warn_title": "Warning: anonymity will be lost",
    "oneid_warn": "Signing in with OneID verifies your identity and cancels anonymity.",
    "oneid_warn2": "Continue only if you need to submit an official application or check a request status. Signing in is not needed for anonymous help.",
    "oneid_continue": "Continue",
    "oneid_cancel": "Cancel",
    "oneid_processing": "Checking the OneID response...",
    "oneid_ok": "Verified through OneID.",
    "oneid_fail": "OneID sign-in failed. You can continue anonymously.",
    "oneid_bad_state": "The security check (state) did not match: sign-in cancelled.",
    "oneid_no_backend": "The OneID server is not configured.",
    "people_legal_title": "Legal aid specialists",
    "people_psy_title": "Psychologist offering free advice",
    "people_verified": "Verified: {v}",
    "form_apply": "Apply",
    "form_step": "Step {n} of {m}",
    "form_next": "Next",
    "form_back": "Back",
    "form_submit": "Submit",
    "form_review": "Review and confirm",
    "form_sending": "Sending...",
    "form_title_legal": "Legal help application",
    "form_title_course": "Course application",
    "form_title_job": "Job search application",
    "form_title_medical": "Medical help request",
    "form_title_child": "Child protection request",
    "form_title_support": "Request",
    "f_name": "Full name",
    "f_phone": "Phone number",
    "f_address": "Address (optional)",
    "f_topic": "Topic",
    "f_desc": "Description of the situation",
    "f_exp": "Work experience (years)",
    "f_sector": "Field",
    "f_child_age": "Child's age",
    "f_course": "Course",
    "f_service": "Service",
    "f_pick": "Choose...",
    "f_consent": "I agree to my data being passed on to process this request",
    "f_privacy": "Note: the application contains personal data (name, phone, address). If you want to stay anonymous, do not submit it: call 1146 instead.",
    "f_emergency": "If you or a child are in danger, do not fill in a form: call 102, 103 or 112 immediately.",
    "f_required": "This field is required",
    "f_name_bad": "Enter your full name",
    "f_phone_bad": "Enter the phone number correctly (for example +998 90 123 45 67)",
    "f_desc_short": "Write at least 10 characters",
    "f_age_bad": "The child's age must be between 0 and 17",
    "f_exp_bad": "Enter a number from 0 to 60",
    "f_consent_req": "Consent is required to continue",
    "form_ok_legal": "Your application was received; our administrators will contact you within {h} hours.",
    "form_ok_contact": "Our administrators will contact you within {h} hours.",
    "form_ok_plain": "Your application was received.",
    "form_local_title": "The application is prepared but NOT sent",
    "form_local_text": "No application server is connected to this site yet, so your data was not sent to anyone. Copy the prepared text below and submit it yourself to the relevant body.",
    "form_err": "The application was not sent (connection error). Copy the prepared text below or call.",
    "form_where": "Where to submit: the nearest police station, your mahalla, an employment centre or my.gov.uz; in emergencies 102, 103, 112.",
    "form_copy": "Copy the application text",
    "form_kind_line": "Application: {k}",
    "form_subject_line": "Subject: {s}",
    "extras_bottom": "Urgent medical help",
    "extras_help_title": "Services with a request form",
    "service_site": "Official website",
    "video_official": "Official source",
    "video_channel": "Channel",
    "video_open_yt": "Open on YouTube",
    "hero_img_alt": "Illustration of the scales of justice",
    "exit_again": "Press Esc again to exit",
    "discard_title": "Close this application?",
    "discard_text": "What you have entered will not be saved and will be lost.",
    "discard_ok": "Yes, close it",
    "discard_cancel": "Keep editing",
    "lang_note": "Your language choice is remembered on this device. “Quick exit” clears it too.",
    "nav_more": "More",
    "page_home_title": "Home",
    "noscript_title": "JavaScript is disabled"
   },
   "law": {
    "updated": "November 2026",
    "disclaimer": "This is general information compiled from open sources in November 2026, not legal advice. Laws change: check the official text on lex.uz or consult a lawyer.",
    "topics": [
     {
      "key": "law_basics",
      "title": "Which law protects you",
      "text": "Law No. ZRU-561 of 2 September 2019 \"On the Protection of Women from Oppression and Violence\" guarantees state protection to victims. Personal data of the victim and of the person who reports oppression or violence is kept confidential as provided by law."
     },
     {
      "key": "protection_order",
      "title": "What a protection order is and how to get one",
      "text": "A protection order is issued by the internal affairs bodies (the crime-prevention inspector); the procedure is set by Cabinet of Ministers Resolution No. 3 of 4 January 2020. The order prohibits the person who committed violence from harassing or committing violence against the victim and from contacting her (indirect contact at work or educational institutions may be an exception). Where to apply: the nearest police station, the crime-prevention inspector, or 102."
     },
     {
      "key": "responsibility",
      "title": "What liability exists for violence",
      "text": "Law No. ZRU-829 of 11 April 2023 introduced separate liability for domestic violence: in the Code of Administrative Responsibility (Article 59-2) and in the Criminal Code (Article 126-1). General principle: a first offence without serious consequences leads to administrative liability; a repeat offence or serious harm to health leads to criminal liability. The punishment (a fine, administrative arrest or imprisonment) depends on the circumstances; in serious cases long imprisonment is possible. The exact article part, fine amounts and terms change: check them on lex.uz."
     },
     {
      "key": "kinds",
      "title": "Types of violence",
      "text": "The law distinguishes the main types of violence: physical, psychological, sexual and economic. It is not only beating: constant humiliation, intimidation, control over money, and forbidding you to work or study can also be violence."
     },
     {
      "key": "children",
      "title": "If a child is also affected",
      "text": "Liability is also established for domestic violence against a child (Law No. ZRU-978 of 21 October 2024). If a child is in danger, call 102 immediately."
     },
     {
      "key": "evidence",
      "title": "How to keep evidence",
      "text": "If it is safe: photos of injuries (with the date), a medical examination certificate, screenshots of threatening messages and calls, names of witnesses. Keep the evidence where the abuser cannot reach it (with a trusted person or in a separate account)."
     }
    ],
    "contacts": [
     {
      "title": "Police and the crime-prevention inspector",
      "text": "102. A protection order is issued here. The report can be written or oral; ask for a document or number confirming that your report was accepted."
     },
     {
      "title": "Ambulance",
      "text": "103. If you are injured, get a medical examination and keep the certificate."
     },
     {
      "title": "Unified emergency dispatch",
      "text": "112. Harassment or violence can also be reported through this number."
     },
     {
      "title": "Helpline",
      "text": "1146 (short number): accepts reports and gives legal and medical-psychological information to women facing harassment and violence. Helpline of the Family and Women's Committee: +998 71 202-10-59 (gov.uz). Numbers may change: check official websites."
     },
     {
      "title": "\"Inson\" social service centres",
      "text": "Harassment and violence can be reported to an \"Inson\" centre or to the local social worker. Find the address and phone on ihma.uz or via 1146."
     },
     {
      "title": "Mahalla and the Family and Women's Committee",
      "text": "Reach your mahalla chair and the women's activist at the mahalla office or via 1146."
     },
     {
      "title": "Women's rehabilitation and adaptation centres",
      "text": "Within the National Agency for Social Protection: temporary shelter and social-legal assistance. Find the address and phone on ihma.uz or via 1146."
     },
     {
      "title": "Prosecutor's office and court",
      "text": "For reports of violations of the law and for lawsuits. Find the addresses of the regional prosecutor's office and court via my.gov.uz or 102; online complaints: pm.gov.uz."
     }
    ]
   },
   "portal": {
    "services": [
     {
      "key": "shelter",
      "title": "Protection from violence",
      "summary": "Protection orders, a safe place and urgent help",
      "intro": "If staying at home is dangerous, you can find a temporary safe place. By law a victim can be placed in a special centre for up to six months (ask about the procedure).",
      "calls": [
       "102",
       "112",
       "1146"
      ],
      "items_title": "A safe place and preparation",
      "items": [
       {
        "title": "Rehabilitation centres",
        "what": "Regional centres within the National Agency for Social Protection provide temporary accommodation, psychological and social-legal help.",
        "where": "Get a referral via 102, 112, 1146, the police or your mahalla. Address and phone: via 1146 or ihma.uz."
       },
       {
        "title": "Temporarily with relatives or friends",
        "what": "Go to a trusted person's home, ideally agreed in advance. Avoid places the abuser knows about.",
        "where": "Talk to the trusted person in advance."
       },
       {
        "title": "Safety plan",
        "what": "Know in advance a code word, an exit route, phone charge, how to leave with children and the address of the nearest police station.",
        "where": "Find the nearest police station in the \"Map\" section."
       }
      ],
      "lists": [
       {
        "title": "Emergency bag checklist",
        "items": [
         "Passport/ID card and children's birth certificates",
         "Marriage certificate and copies of other important documents",
         "Cash and a bank card",
         "Medicines and medical records",
         "Phone, charger and a power bank",
         "Keys and a change of clothes for a day or two",
         "Essentials for children",
         "Phone numbers of close people on paper"
        ]
       }
      ],
      "links": [
       {
        "title": "Find the nearest police station on the map",
        "route": "map"
       }
      ],
      "notes": [],
      "process_title": "How to get help",
      "process": [
       "If there is danger, call 102 or 112; if you can, move to a safe place.",
       "Call 1146 and ask for a referral for accommodation.",
       "Apply through the police or your mahalla: they will refer you to a rehabilitation centre.",
       "Take your documents and essentials (the emergency bag).",
       "The exact address of the centre and the admission procedure are given with the referral."
      ],
      "privacy_note": "For safety, the exact addresses of shelters are not published: the procedure, referral and how to get there are given via 1146, 112 or the police. Below you can find the nearest police station on the map.",
      "map_btn": "Find the nearest police station on the map",
      "regions_btn": "Regional directory",
      "videos": [
       "2lMYU6zUe-8",
       "6W2-qkOZIws",
       "34sk-uNsHqk",
       "ta0_X5EFiCA",
       "QGnoc1Kvj1Q"
      ],
      "videos_title": "Related videos (YouTube)"
     },
     {
      "key": "psychology",
      "title": "Psychological help",
      "summary": "Stress, pressure and counselling",
      "intro": "Fear, shame, exhaustion and anxiety are natural feelings in this situation. You are not to blame. Below are kinds of help and recovery methods you can use today.",
      "calls": [
       "1146",
       "103",
       "112"
      ],
      "crisis": "If you are thinking about harming yourself or ending your life, do not stay alone: call 103 or 112 right away, contact 1146 and tell someone close to you.",
      "items_title": "Kinds of help and recovery",
      "items": [
       {
        "title": "First aid: calming down",
        "what": "Breathe slowly: in for 4 seconds, out for 6, five times. Then 5-4-3-2-1: see 5 things, touch 4, hear 3 sounds, notice 2 smells, 1 taste.",
        "where": "Anywhere, right now."
       },
       {
        "title": "Helpline and talking to a psychologist",
        "what": "An anonymous conversation and advice from a specialist.",
        "where": "1146; psychologists at \"Inson\" centres; rehabilitation centres. Centre contacts: ihma.uz or 1146."
       },
       {
        "title": "A trusted person and support groups",
        "what": "Tell one trusted person about your situation. Talking with people in a similar situation reduces loneliness.",
        "where": "A relative, a friend, the mahalla women's activist; \"Inson\" centres."
       },
       {
        "title": "Sleep, food, movement",
        "what": "Recovery starts with the body: sleep at regular times, three meals, water, 15-20 minutes of walking.",
        "where": "Every day, in small steps."
       },
       {
        "title": "Do not blame yourself",
        "what": "Only the person who used violence is responsible for it. Thoughts like \"why did I put up with it\" or \"it is my fault\" are natural but untrue.",
        "where": "You can work on these thoughts with a psychologist."
       },
       {
        "title": "Boundaries and a safety plan",
        "what": "Agree a \"code word\" with a trusted person, keep documents and money in one place, decide in advance where you can go if there is danger.",
        "where": "See the \"Temporary shelter\" section."
       },
       {
        "title": "Help for children",
        "what": "Children who have seen violence may feel anxiety, fear and aggression. A child psychologist can help.",
        "where": "A child psychologist (an \"Inson\" centre, a clinic); the child protection helpline 1246 (check in an official source)."
       },
       {
        "title": "When to see a specialist",
        "what": "If these last longer than 2 weeks: insomnia, panic attacks, strong anxiety, a sharp change in appetite, constant sadness.",
        "where": "A clinic (psychologist/doctor), an \"Inson\" centre, 1146."
       }
      ],
      "videos_title": "Video and audio for calm (YouTube)",
      "videos": [
       "B5aD5_oGiNc",
       "0seipZ1zqZg",
       "tBGp002FJNU",
       "sjC3AXIDYyU"
      ],
      "anon_chat": true,
      "tips_title": "5 practical ways to reduce stress",
      "tips": [
       {
        "title": "Slow breathing",
        "text": "Breathe in for 4 seconds, out for 6. Repeat 5 times."
       },
       {
        "title": "The 5-4-3-2-1 method",
        "text": "See 5 things, touch 4, hear 3 sounds, notice 2 smells and 1 taste."
       },
       {
        "title": "Muscle relaxation",
        "text": "Tense each muscle group for 5 seconds, then release: legs, stomach, arms, shoulders, face."
       },
       {
        "title": "A short walk",
        "text": "Take a 10-15 minute break, drink water and, if possible, get some fresh air."
       },
       {
        "title": "Write your thoughts down",
        "text": "Write your worries down, then split them into \"what I can handle today\" and \"what is out of my hands\"."
       }
      ],
      "tips_note": "If things get worse or last longer than 2 weeks, contact a psychologist or 1146."
     },
     {
      "key": "legal",
      "title": "Legal advice",
      "summary": "Help protecting your rights",
      "intro": "Violence and harassment can affect anyone regardless of gender. Below are 10 main types of legal help and where to apply for each. Laws and procedures change: check lex.uz or ask a lawyer.",
      "calls": [
       "102",
       "112",
       "1146"
      ],
      "items_title": "10 types of legal help and where to apply",
      "items": [
       {
        "title": "Protection order",
        "what": "An official document that forbids the abuser to approach, contact or harass you. An order is issued for up to 30 days and may be extended.",
        "where": "The nearest police station, the crime-prevention inspector, 102 or 112."
       },
       {
        "title": "Reporting violence",
        "what": "Report the incident and ask for action. Get a document or number confirming that your report was accepted.",
        "where": "102, 112 or the police station; for advice call 1146."
       },
       {
        "title": "Medical examination and documenting injuries",
        "what": "Have injuries and your condition recorded in a medical document: it becomes important evidence later.",
        "where": "The nearest hospital or clinic (103). The police may issue a referral for a forensic medical examination."
       },
       {
        "title": "Keeping evidence",
        "what": "Dated photos, screenshots of threats and calls, voice recordings, names of witnesses.",
        "where": "Store with a trusted person or in a separate account; attach to your report."
       },
       {
        "title": "Dissolving a marriage (divorce)",
        "what": "If there are no joint minor children and both sides agree, at the civil registry (FHDYo); otherwise in court. Procedure and terms may change.",
        "where": "The FHDYo office or the district (city) civil court. Check the procedure on gov.uz."
       },
       {
        "title": "Child support and child matters",
        "what": "The child's residence, child support (alimony) and contact arrangements are set through the court.",
        "where": "The court; the guardianship authority (hokimiyat/mahalla). Enforcement of a decision: the enforcement bureau."
       },
       {
        "title": "Housing and property rights",
        "what": "Protection against unlawful eviction and division of joint property.",
        "where": "The court; hokimiyat or mahalla; a lawyer's advice."
       },
       {
        "title": "Workplace harassment and labour rights",
        "what": "Complaints about unpaid wages, unlawful dismissal, discrimination and harassment.",
        "where": "The regional labour inspectorate, the court, the prosecutor's office, the employer's superior body."
       },
       {
        "title": "Compensation for damage and moral harm",
        "what": "Claiming compensation for injuries, treatment, damaged property and moral harm.",
        "where": "The court (a civil claim within a criminal case or a separate claim)."
       },
       {
        "title": "Free legal aid and complaints",
        "what": "A mechanism of state-funded legal aid for victims of violence is being introduced; bar associations may also give free advice. Complaints: the prosecutor's office, the Ombudsman, the President's virtual reception.",
        "where": "Rehabilitation centres for women and children, \"Inson\" centres, bar associations, the prosecutor's office. Ask about the current procedure."
       }
      ],
      "videos_title": "Video lessons (YouTube)",
      "videos": [
       "DfswjOCL5WE",
       "XKFvU-b8Wiw",
       "sxM4XoxnRE4",
       "uTEM3rwPcnU",
       "8IV-Jm78j4Y",
       "2lMYU6zUe-8"
      ],
      "notes": [
       "You can contact the Ombudsman (the Oliy Majlis Commissioner for Human Rights) and the President's virtual reception through the official websites. Official websites: ombudsman.uz (Ombudsman) and pm.gov.uz (the President's virtual reception)."
      ],
      "show_law": true,
      "officials_title": "Official contacts: who to turn to",
      "officials": [
       {
        "title": "Police and the crime-prevention inspector",
        "text": "Protection orders and taking reports. Get your mahalla inspector's contact from the mahalla office or via 102.",
        "call": "102"
       },
       {
        "title": "Unified emergency dispatch",
        "text": "The single number for emergencies.",
        "call": "112"
       },
       {
        "title": "Helpline",
        "text": "Advice and referral for harassment and violence.",
        "call": "1146"
       },
       {
        "title": "Prosecutor's office",
        "text": "Complaints about violations of the law: the President's virtual reception; find the regional prosecutor's address via my.gov.uz.",
        "url": "https://pm.gov.uz"
       },
       {
        "title": "Ombudsman",
        "text": "Human rights appeals and complaints.",
        "url": "https://ombudsman.uz"
       }
      ],
      "laws_title": "Key legal provisions (short explanations)",
      "laws": [
       {
        "title": "Law ZRU-561 (2019): protecting women from harassment and violence",
        "text": "Sets out the protection order, confidentiality of the reporting person's data and the duties of state bodies."
       },
       {
        "title": "Protection order",
        "text": "Issued by the police; forbids the abuser to approach, contact or harass you. Issued for up to 30 days and may be extended."
       },
       {
        "title": "Administrative Code, Article 59-2",
        "text": "Administrative liability for domestic violence (usually a first offence without serious consequences)."
       },
       {
        "title": "Criminal Code, Article 126-1",
        "text": "Criminal liability for domestic violence (repeat offence or serious consequences). The type and term of punishment depend on the circumstances."
       },
       {
        "title": "Laws ZRU-829 (2023) and ZRU-978 (2024)",
        "text": "Amendments that introduced liability for domestic violence and covered violence against a child."
       }
      ],
      "laws_note": "Article numbers and content may change: check the official text on lex.uz. This is not legal advice.",
      "form": "legal",
      "form_btn": "Prepare an application (step by step)"
     },
     {
      "key": "housing",
      "title": "Economic support",
      "summary": "Housing subsidies and financial aid",
      "intro": "Young families and people in need may qualify for state subsidies or preferential mortgage programmes. Conditions change often: check them with your mahalla, a bank branch or an official website.",
      "calls": [],
      "lists": [
       {
        "title": "Documents usually needed (depending on the programme)",
        "items": [
         "Passport or ID card",
         "Marriage certificate (if any)",
         "Children's birth certificates",
         "Mahalla certificate on family composition",
         "Certificate of income or place of work",
         "Document on need for housing or lack of housing",
         "Bank questionnaire and application",
         "Proof of the down payment, if there is one"
        ]
       },
       {
        "title": "Steps",
        "items": [
         "1. Find out the programme conditions at your mahalla, bank or the official website.",
         "2. Gather the documents and make copies.",
         "3. Submit an application to the bank or the relevant body.",
         "4. Keep the number confirming that your application was accepted.",
         "5. Follow the result; if refused, ask for the reason in writing."
        ]
       }
      ],
      "notes": [
       "Tip: if you are a single parent or a family that has left violence, a social worker (an \"Inson\" centre) may tell you about extra benefits. Programme conditions and the text of the decision: lex.uz and my.gov.uz; application: your mahalla or a bank branch."
      ],
      "types_title": "Types of subsidies",
      "types": [
       {
        "title": "Mortgage loan subsidy",
        "text": "The state covers part of the down payment and interest. In 2026 applications are accepted from 16 March."
       },
       {
        "title": "Housing subsidy for specific groups",
        "text": "There is a separate procedure for some groups (for example medical workers, top-category teachers, culture and arts workers). Application periods are announced separately."
       },
       {
        "title": "Subsidy on targeted mortgage deposits",
        "text": "A subsidy mechanism for those who save up in advance for housing."
       }
      ],
      "requirements_title": "Requirements",
      "requirements": [
       "The applicant and spouse must own no residential property anywhere in the country.",
       "The required score under the social criteria (for the mortgage subsidy in March 2026: 30 or higher).",
       "Average monthly income within the set social criteria.",
       "Requirements on the banking system and credit history: ask the bank for exact conditions.",
       "Application: through a Public Services Centre, the myGov mobile app or the my.gov.uz portal.",
       "Conditions and deadlines change: check my.gov.uz and lex.uz."
      ],
      "service_url": "https://my.gov.uz/uz/service/325",
      "service_btn": "Application: my.gov.uz service (mortgage subsidy)",
      "videos": [
       "7UQmHWO-UD8",
       "E9u2NVjaExg",
       "XR41Eyk0W5k",
       "Kf1hoDHJE7k",
       "PxbcMygCEHE"
      ],
      "videos_title": "Related videos (YouTube)"
     },
     {
      "key": "jobs",
      "title": "Employment help",
      "summary": "Finding work, your CV and vacancies",
      "intro": "To find a job, first prepare a short, clear CV, then look at vacancies and organisations that help.",
      "calls": [],
      "lists": [
       {
        "title": "Writing a CV: 7 steps",
        "items": [
         "Write your name and phone number (you do not have to give a full address).",
         "Objective: which position you are applying for (1 line).",
         "Work experience: from the latest. If you had no formal job, include home and community work.",
         "Education, courses and certificates.",
         "Skills: languages, computer, sewing, cooking, etc.",
         "Keep it to 1 page, free of mistakes and specific.",
         "Save the file as PDF and check that it opens on a phone."
        ]
       },
       {
        "title": "Preparing for an interview",
        "items": [
         "Spend 5 minutes reading about the company.",
         "Prepare a one-minute story about yourself.",
         "Ask about salary, working hours and the contract."
        ]
       },
       {
        "title": "Organisations that help",
        "items": [
         "Employment centres (Labour Agency): job search and vocational training. Centre contacts: ihma.uz or 1146.",
         "\"Inson\" social service centres: a social worker can refer you.",
         "Your mahalla and the women's activist: information on local vacancies.",
         "Helpline 1146: referral to organisations."
        ]
       }
      ],
      "cv": {
       "title": "CV template",
       "text": "FIRST LAST NAME\nPhone: [your number]\n\nOBJECTIVE\n[Position title]\n\nWORK EXPERIENCE\n[Years] - [Place/Position]: [what you did, 1-2 lines]\n\nEDUCATION AND COURSES\n[Year] - [Institution/Course]\n\nSKILLS\n[Languages, computer, sewing, cooking...]"
      },
      "links_title": "Sources of vacancies",
      "links": [
       {
        "title": "hh.uz: job listings",
        "url": "https://hh.uz",
        "note": "A job listings site. Check the site yourself."
       },
       {
        "title": "ish.mehnat.uz: state job portal",
        "url": "https://ish.mehnat.uz",
        "note": "The address may have changed: check an official source."
       }
      ],
      "notes": [
       "Warning: beware of ads that ask for money upfront, demand a copy of your passport be sent to an untrustworthy place or promise \"easy and big income\"."
      ],
      "form": "job",
      "sectors_title": "Choose a field and apply",
      "sectors": [
       "Retail and services",
       "Education and childcare",
       "Healthcare and care",
       "Sewing and textiles",
       "Food and catering",
       "Agriculture",
       "Office and accounting",
       "IT and design",
       "Beauty services",
       "Construction and repair",
       "Transport and logistics",
       "Handicrafts"
      ],
      "videos": [
       "vjKI-Bmk0mU",
       "SucS802rlfs",
       "5uVDIJMudOs"
      ],
      "videos_title": "Related videos (YouTube)"
     },
     {
      "key": "courses",
      "title": "Vocational courses",
      "summary": "10 trades, video lessons and applying",
      "intro": "Your own income opens the way to freedom. The 10 most popular directions: each has a link to find video lessons and guidance on applying.",
      "calls": [],
      "items_title": "The 10 most popular trades",
      "apply": true,
      "items": [
       {
        "title": "Sewing and tailoring",
        "what": "Making and mending clothes and working to order. You can start from home.",
        "where": "Employment centre, vocational training centres, your mahalla or an \"Inson\" centre. Find the address and phone on ihma.uz or via 1146.",
        "video": "gbM7QzRrwIE"
       },
       {
        "title": "IT and graphic design",
        "what": "Design, web pages and computer skills; remote work is possible.",
        "where": "Employment centre, vocational training centres, your mahalla or an \"Inson\" centre. Find the address and phone on ihma.uz or via 1146.",
        "video": "y8hgPeIlkXY"
       },
       {
        "title": "Hairdressing and beauty services",
        "what": "Haircuts, manicure, basics of cosmetology; working with regular clients.",
        "where": "Employment centre, vocational training centres, your mahalla or an \"Inson\" centre. Find the address and phone on ihma.uz or via 1146.",
        "video": "_LmoCPkOFEk"
       },
       {
        "title": "Cooking and baking",
        "what": "Preparing meals, cakes and sweets to order; convenient for a small business.",
        "where": "Employment centre, vocational training centres, your mahalla or an \"Inson\" centre. Find the address and phone on ihma.uz or via 1146.",
        "video": "PY6dFDRvxXE"
       },
       {
        "title": "Accounting and 1C",
        "what": "Bookkeeping, tax reporting and the 1C program; in demand at small businesses.",
        "where": "Employment centre, vocational training centres, your mahalla or an \"Inson\" centre. Find the address and phone on ihma.uz or via 1146.",
        "video": "TIaHrAS9Nq4"
       },
       {
        "title": "Online sales and marketing (SMM)",
        "what": "Selling products on marketplaces and social media, working with customers.",
        "where": "Employment centre, vocational training centres, your mahalla or an \"Inson\" centre. Find the address and phone on ihma.uz or via 1146.",
        "video": "aiXbe4ZlQkI"
       },
       {
        "title": "Handicrafts (embroidery, pottery, knitting)",
        "what": "Traditional crafts: selling as gifts and souvenirs, products for tourists.",
        "where": "Employment centre, vocational training centres, your mahalla or an \"Inson\" centre. Find the address and phone on ihma.uz or via 1146.",
        "video": "bNwvF-AWXk4"
       },
       {
        "title": "Foreign languages and translation",
        "what": "English, Russian and other languages: teaching, translation, working with clients.",
        "where": "Employment centre, vocational training centres, your mahalla or an \"Inson\" centre. Find the address and phone on ihma.uz or via 1146.",
        "video": "V98sNMEy3wE"
       },
       {
        "title": "Childcare worker",
        "what": "Kindergarten assistant, nanny, working with children; there is demand on the labour market.",
        "where": "Employment centre, vocational training centres, your mahalla or an \"Inson\" centre. Find the address and phone on ihma.uz or via 1146.",
        "video": "SLZcrwp5zLI"
       },
       {
        "title": "Agribusiness (greenhouse, vegetables, flowers)",
        "what": "Growing and selling vegetables and flowers on a home plot or in a greenhouse.",
        "where": "Employment centre, vocational training centres, your mahalla or an \"Inson\" centre. Find the address and phone on ihma.uz or via 1146.",
        "video": "cULMpX4ezS0"
       }
      ],
      "notes": [],
      "form": "course",
      "videos": [
       "9VweHLVxzeE",
       "O81iPt4YX3g",
       "Q-pLA3RPvwo",
       "Uq0zKR5RGrw",
       "pwbY8Tcbyqs"
      ],
      "videos_title": "Related videos (YouTube)"
     }
    ],
    "extra": [
     {
      "title": "\"Inson\" social service centres",
      "text": "A social worker, a psychologist and a referral service. Centre contacts: ihma.uz or 1146."
     },
     {
      "title": "Rehabilitation centres for women and children",
      "text": "Temporary accommodation, psychological and social-legal help."
     },
     {
      "title": "Prosecutor's office and court",
      "text": "Complaints about violations of the law and lawsuits."
     },
     {
      "title": "Financial support",
      "text": "Social benefits and financial aid are requested through your mahalla. Ask the mahalla about conditions."
     },
     {
      "title": "Digital safety",
      "text": "Change passwords, turn off location sharing; if there is blackmail or tracking, contact 102 and keep the evidence."
     }
    ],
    "blog": [
     {
      "title": "How to make a safety plan",
      "text": "A safety plan helps you act without hesitation in a moment of danger. Choose a trusted person and agree a code word. Keep documents, money and medicines in one place. Know in advance where to go and which route to take. If you have children, teach them a simple rule: if there is danger, go to the neighbours. Keep the plan where the abuser cannot see it."
     },
     {
      "title": "Protection order: step by step",
      "text": "1) If it is safe, write down what happened and keep the evidence. 2) Contact the nearest police station or the crime-prevention inspector; you can also call 102 or 112. 3) Ask for a number or document confirming that your report was accepted. 4) If an order is issued, keep a copy with a trusted person too. 5) If the order is violated, report it to 102 immediately. The procedure may change: check lex.uz."
     },
     {
      "title": "Recovery: the first 7 days",
      "text": "In the first days the goal is small: be safe, sleep, eat and drink water. Walk for 15 minutes every day. Talk to one trusted person. Do not spend much time on news and social media. Feeling weak is not a flaw, it is your body's protective reaction. Within a week contact a psychologist or 1146."
     }
    ],
    "about": {
     "text": [
      "Ochiq Muloqot is a digital safety and social support platform for people facing violence, harassment, psychological pressure and life difficulties. The project is designed equally for women and men.",
      "We offer anonymous legal information, psychological support, guidance on finding temporary shelter, and practical help with learning a trade, finding a job and housing subsidies."
     ],
     "goals_title": "Our goals",
     "goals": [
      "Put safety and privacy first",
      "Provide reliable information and refer to the right places",
      "Support economic independence: a trade, a job, housing",
      "Judge no one and leave no one alone"
     ],
     "honest_title": "What we do not do",
     "honest": "The site does not send an automatic signal to the police. Application forms pass data on only if an application server is connected; otherwise nothing is sent. If you are in danger, call 102 or 112."
    },
    "call_labels": {
     "102": "Police",
     "103": "Ambulance",
     "112": "Unified dispatch",
     "1146": "Helpline",
     "1246": "Child protection"
    },
    "sources_title": "Official sources",
    "sources": [
     {
      "url": "https://my.gov.uz",
      "title": "my.gov.uz",
      "note": "Single portal of interactive public services"
     },
     {
      "url": "https://lex.uz",
      "title": "lex.uz",
      "note": "National database of Uzbekistan's legislation"
     },
     {
      "url": "https://ihma.uz",
      "title": "ihma.uz",
      "note": "National Agency for Social Protection: \"Inson\" centres"
     },
     {
      "url": "https://pm.gov.uz",
      "title": "pm.gov.uz",
      "note": "The President's virtual reception"
     },
     {
      "url": "https://ombudsman.uz",
      "title": "ombudsman.uz",
      "note": "Oliy Majlis Commissioner for Human Rights (Ombudsman)"
     }
    ],
    "extra_other_title": "Other useful services",
    "extra_groups": [
     {
      "key": "care",
      "title": "Medical help and child protection",
      "intro": "In an emergency do not fill in a form: call right away. The form is for non-urgent requests.",
      "bottom_call": "103",
      "items": [
       {
        "key": "medical",
        "form": "medical",
        "title": "Medical help",
        "text": "Injuries, a gynaecologist, trauma doctor or psychiatrist. In an emergency call 103.",
        "calls": [
         "103"
        ]
       },
       {
        "key": "child",
        "form": "child",
        "title": "Child protection",
        "text": "If a child is in danger or has suffered violence. Call 102 immediately or the child helpline 1246 (check in an official source).",
        "calls": [
         "102",
         "1246"
        ]
       }
      ],
      "videos": [
       "CQvn4yjceJQ",
       "u68tS2Zc1ts",
       "SLZcrwp5zLI",
       "VXOrUNDHkbk"
      ]
     },
     {
      "key": "support",
      "title": "Employment, mahalla, Ombudsman and legal clinics",
      "intro": "Describe your request: we will explain where it can be directed.",
      "bottom_call": "",
      "items": [
       {
        "key": "employment",
        "form": "support",
        "title": "Employment centres",
        "text": "Job search, vocational training and social support. You can also apply via my.gov.uz.",
        "calls": [],
        "url": "https://my.gov.uz"
       },
       {
        "key": "mahalla",
        "form": "support",
        "title": "Mahalla",
        "text": "Contact with the mahalla chair, the women's activist and the crime-prevention inspector; financial aid and social matters.",
        "calls": [
         "1146"
        ]
       },
       {
        "key": "ombudsman",
        "form": "support",
        "title": "Ombudsman",
        "text": "Human rights appeals and complaints through the official website.",
        "calls": [],
        "url": "https://ombudsman.uz"
       },
       {
        "key": "clinics",
        "form": "support",
        "title": "Legal clinics",
        "text": "University legal clinics and NGOs may give free advice; find the list on my.gov.uz and university websites.",
        "calls": []
       }
      ],
      "videos": [
       "5uVDIJMudOs",
       "vjKI-Bmk0mU",
       "ta0_X5EFiCA"
      ]
     }
    ],
    "extras_disclaimer": "The \"Additional help\" page gives general information and does not replace advice from a specialist.",
    "extras_tagline": "These services offer open dialogue and new opportunities and keep you connected through helplines.",
    "page_videos": {
     "home": [
      "2lMYU6zUe-8",
      "B5aD5_oGiNc",
      "DfswjOCL5WE",
      "7UQmHWO-UD8"
     ],
     "help": [
      "ta0_X5EFiCA",
      "6W2-qkOZIws",
      "CQvn4yjceJQ",
      "5uVDIJMudOs"
     ],
     "blog": [
      "34sk-uNsHqk",
      "h-pbf6-sDJc",
      "_5FZNKpUn10",
      "VXOrUNDHkbk"
     ],
     "map": [
      "ta0_X5EFiCA",
      "2lMYU6zUe-8"
     ],
     "about": [
      "QGnoc1Kvj1Q",
      "34sk-uNsHqk"
     ]
    },
    "page_videos_title": "Related videos (YouTube)"
   }
  }
 },
 "regions": [
  {
   "key": "karakalpakstan",
   "lat": 42.46,
   "lon": 59.61,
   "name": {
    "uz": "Qoraqalpog'iston Respublikasi",
    "ru": "Республика Каракалпакстан",
    "en": "Republic of Karakalpakstan"
   },
   "city": {
    "uz": "Nukus",
    "ru": "Нукус",
    "en": "Nukus"
   }
  },
  {
   "key": "andijan",
   "lat": 40.7821,
   "lon": 72.3442,
   "name": {
    "uz": "Andijon viloyati",
    "ru": "Андижанская область",
    "en": "Andijan Region"
   },
   "city": {
    "uz": "Andijon",
    "ru": "Андижан",
    "en": "Andijan"
   }
  },
  {
   "key": "bukhara",
   "lat": 39.7747,
   "lon": 64.4286,
   "name": {
    "uz": "Buxoro viloyati",
    "ru": "Бухарская область",
    "en": "Bukhara Region"
   },
   "city": {
    "uz": "Buxoro",
    "ru": "Бухара",
    "en": "Bukhara"
   }
  },
  {
   "key": "fergana",
   "lat": 40.3842,
   "lon": 71.7843,
   "name": {
    "uz": "Farg'ona viloyati",
    "ru": "Ферганская область",
    "en": "Fergana Region"
   },
   "city": {
    "uz": "Farg'ona",
    "ru": "Фергана",
    "en": "Fergana"
   }
  },
  {
   "key": "jizzakh",
   "lat": 40.1158,
   "lon": 67.8422,
   "name": {
    "uz": "Jizzax viloyati",
    "ru": "Джизакская область",
    "en": "Jizzakh Region"
   },
   "city": {
    "uz": "Jizzax",
    "ru": "Джизак",
    "en": "Jizzakh"
   }
  },
  {
   "key": "khorezm",
   "lat": 41.55,
   "lon": 60.6333,
   "name": {
    "uz": "Xorazm viloyati",
    "ru": "Хорезмская область",
    "en": "Khorezm Region"
   },
   "city": {
    "uz": "Urganch",
    "ru": "Ургенч",
    "en": "Urgench"
   }
  },
  {
   "key": "namangan",
   "lat": 41.0011,
   "lon": 71.6725,
   "name": {
    "uz": "Namangan viloyati",
    "ru": "Наманганская область",
    "en": "Namangan Region"
   },
   "city": {
    "uz": "Namangan",
    "ru": "Наманган",
    "en": "Namangan"
   }
  },
  {
   "key": "navoiy",
   "lat": 40.0844,
   "lon": 65.3792,
   "name": {
    "uz": "Navoiy viloyati",
    "ru": "Навоийская область",
    "en": "Navoiy Region"
   },
   "city": {
    "uz": "Navoiy",
    "ru": "Навои",
    "en": "Navoiy"
   }
  },
  {
   "key": "kashkadarya",
   "lat": 38.8606,
   "lon": 65.7891,
   "name": {
    "uz": "Qashqadaryo viloyati",
    "ru": "Кашкадарьинская область",
    "en": "Kashkadarya Region"
   },
   "city": {
    "uz": "Qarshi",
    "ru": "Карши",
    "en": "Karshi"
   }
  },
  {
   "key": "samarkand",
   "lat": 39.6542,
   "lon": 66.9597,
   "name": {
    "uz": "Samarqand viloyati",
    "ru": "Самаркандская область",
    "en": "Samarkand Region"
   },
   "city": {
    "uz": "Samarqand",
    "ru": "Самарканд",
    "en": "Samarkand"
   }
  },
  {
   "key": "syrdarya",
   "lat": 40.4897,
   "lon": 68.7842,
   "name": {
    "uz": "Sirdaryo viloyati",
    "ru": "Сырдарьинская область",
    "en": "Syrdarya Region"
   },
   "city": {
    "uz": "Guliston",
    "ru": "Гулистан",
    "en": "Gulistan"
   }
  },
  {
   "key": "surkhandarya",
   "lat": 37.2242,
   "lon": 67.2783,
   "name": {
    "uz": "Surxondaryo viloyati",
    "ru": "Сурхандарьинская область",
    "en": "Surkhandarya Region"
   },
   "city": {
    "uz": "Termiz",
    "ru": "Термез",
    "en": "Termez"
   }
  },
  {
   "key": "tashkent_region",
   "lat": 41.04,
   "lon": 69.36,
   "name": {
    "uz": "Toshkent viloyati",
    "ru": "Ташкентская область",
    "en": "Tashkent Region"
   },
   "city": {
    "uz": "Nurafshon",
    "ru": "Нурафшон",
    "en": "Nurafshon"
   }
  },
  {
   "key": "tashkent_city",
   "lat": 41.2995,
   "lon": 69.2401,
   "name": {
    "uz": "Toshkent shahri",
    "ru": "город Ташкент",
    "en": "Tashkent city"
   },
   "city": {
    "uz": "Toshkent",
    "ru": "Ташкент",
    "en": "Tashkent"
   }
  }
 ],
 "people": {
  "legal": [],
  "psychology": []
 },
 "videos": {
  "2lMYU6zUe-8": {
   "ch": "O‘zbekiston Respublikasi Oliy Majlisi",
   "vlang": "uz",
   "official": true,
   "t": {
    "uz": "Xotin-qizlarni tazyiq va zo‘ravonlikdan himoya qilish qonuni",
    "ru": "Закон о защите женщин от притеснения и насилия",
    "en": "The law on protecting women from harassment and violence"
   }
  },
  "34sk-uNsHqk": {
   "ch": "Kun.uz",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Zo‘ravonlikka yechim bormi? (jurnalistik tahlil)",
    "ru": "Есть ли решение проблемы насилия? (репортаж)",
    "en": "Is there a solution to violence? (news report)"
   }
  },
  "6W2-qkOZIws": {
   "ch": "Nigora Valixanova",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Zo‘ravonlik turlari va ularni oldini olish",
    "ru": "Виды насилия и их предотвращение",
    "en": "Types of violence and how to prevent them"
   }
  },
  "QGnoc1Kvj1Q": {
   "ch": "Amerika Ovozi",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "«Zo‘ravonlik qadriyat emas» — mutaxassis bilan suhbat",
    "ru": "«Насилие — не ценность»: интервью со специалистом",
    "en": "“Violence is not a value” — an expert interview"
   }
  },
  "ta0_X5EFiCA": {
   "ch": "Adliya vazirligi",
   "vlang": "uz",
   "official": true,
   "t": {
    "uz": "Ishonch telefoni qanday ishlaydi (Adliya vazirligi)",
    "ru": "Как работает телефон доверия (Минюст)",
    "en": "How the helpline works (Ministry of Justice)"
   }
  },
  "DfswjOCL5WE": {
   "ch": "Civil Uz | Yuridik maslahat",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Aliment undirish tartibi qanday?",
    "ru": "Каков порядок взыскания алиментов?",
    "en": "How is child support collected?"
   }
  },
  "XKFvU-b8Wiw": {
   "ch": "Yurist Abdullayev",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Aliment uchun sudga onlayn ariza kiritish",
    "ru": "Подача онлайн-заявления в суд на алименты",
    "en": "Filing a child-support claim online"
   }
  },
  "sxM4XoxnRE4": {
   "ch": "Qizlar akademiyasi",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Nikohni tugatish qanday amalga oshiriladi (oila huquqi)",
    "ru": "Как происходит расторжение брака (семейное право)",
    "en": "How a marriage is dissolved (family law)"
   }
  },
  "uTEM3rwPcnU": {
   "ch": "Aslbek Qosimov",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Sud qarori chiqdi — pulni qanday undirib olish mumkin",
    "ru": "Решение суда есть — как взыскать деньги",
    "en": "The court has ruled — how to actually collect"
   }
  },
  "8IV-Jm78j4Y": {
   "ch": "Yangi hayot hokimligi",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "O‘tgan muddat uchun ham aliment undirsa bo‘ladimi?",
    "ru": "Можно ли взыскать алименты за прошедший период?",
    "en": "Can child support be claimed for past periods?"
   }
  },
  "B5aD5_oGiNc": {
   "ch": "Mahorat akademiyasi",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Stress va uni yengish usullari",
    "ru": "Стресс и способы его преодоления",
    "en": "Stress and ways to overcome it"
   }
  },
  "0seipZ1zqZg": {
   "ch": "Uzlogiya: psixologiya haqida",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Xavotir, vahima va qo‘rquvdan xalos bo‘lish",
    "ru": "Как справиться с тревогой, паникой и страхом",
    "en": "Coping with anxiety, panic and fear"
   }
  },
  "tBGp002FJNU": {
   "ch": "XPƎRT MEDIA",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Psixologik maslahatlar: erkaklar, ayollar va qizlar uchun",
    "ru": "Психологические советы для мужчин, женщин и девушек",
    "en": "Psychological advice for men, women and girls"
   }
  },
  "sjC3AXIDYyU": {
   "ch": "Psixolog Ziyodillaxon Asadullayeva",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "5 daqiqada tinchlantiruvchi mashq (stressdan chiqish)",
    "ru": "Успокаивающее упражнение за 5 минут",
    "en": "A 5-minute calming exercise"
   }
  },
  "vjKI-Bmk0mU": {
   "ch": "Rezyume tayyorlash markazi",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Rezyume namunasi: qanday to‘ldiriladi",
    "ru": "Образец резюме: как его заполнить",
    "en": "A CV template and how to fill it in"
   }
  },
  "SucS802rlfs": {
   "ch": "Rezyume tayyorlash markazi",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Telefon orqali rezyume tayyorlash",
    "ru": "Как составить резюме с телефона",
    "en": "Making a CV on your phone"
   }
  },
  "5uVDIJMudOs": {
   "ch": "Jobo",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Rezyume, CV va obyektivka: qaysi biri kerak?",
    "ru": "Резюме, CV и объективка: что выбрать?",
    "en": "CV, résumé or objektivka: which one do you need?"
   }
  },
  "7UQmHWO-UD8": {
   "ch": "YIDXP / my.gov.uz",
   "vlang": "uz",
   "official": true,
   "t": {
    "uz": "Ipoteka subsidiyasini olish tartibi soddalashtirildi",
    "ru": "Порядок получения ипотечной субсидии упрощён",
    "en": "The mortgage-subsidy procedure has been simplified"
   }
  },
  "E9u2NVjaExg": {
   "ch": "Huquqshunos yordami",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Uy-joy sotib olish uchun subsidiya ajratish tartibi",
    "ru": "Порядок выделения субсидии на покупку жилья",
    "en": "How a housing-purchase subsidy is granted"
   }
  },
  "XR41Eyk0W5k": {
   "ch": "Davlat bolasi",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "my.gov.uz portalida uy-joyga ariza berish tartibi",
    "ru": "Как подать заявление на жильё на портале my.gov.uz",
    "en": "Applying for housing on the my.gov.uz portal"
   }
  },
  "Kf1hoDHJE7k": {
   "ch": "UZREPORT TV",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Ipoteka subsidiyalari uchun ariza qabuli boshlandi",
    "ru": "Начался приём заявок на ипотечные субсидии",
    "en": "Applications for mortgage subsidies have opened"
   }
  },
  "PxbcMygCEHE": {
   "ch": "UZREPORT TV",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Bolalar nafaqasi va moddiy yordamga onlayn ariza",
    "ru": "Онлайн-заявление на детское пособие и материальную помощь",
    "en": "Applying online for child benefit and material aid"
   }
  },
  "gbM7QzRrwIE": {
   "ch": "Kasana uz",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Tikuvchilik darslari (2-dars)",
    "ru": "Уроки шитья (урок 2)",
    "en": "Sewing lessons (lesson 2)"
   }
  },
  "y8hgPeIlkXY": {
   "ch": "Co-Learning Academy",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Grafik dizayn: Adobe Illustrator darslari",
    "ru": "Графический дизайн: уроки Adobe Illustrator",
    "en": "Graphic design: Adobe Illustrator lessons"
   }
  },
  "_LmoCPkOFEk": {
   "ch": "Samarqand monomarkazi",
   "vlang": "uz",
   "official": true,
   "t": {
    "uz": "Sartaroshlik: 1-dars, asboblar",
    "ru": "Парикмахерское дело: урок 1, инструменты",
    "en": "Hairdressing: lesson 1, the tools"
   }
  },
  "PY6dFDRvxXE": {
   "ch": "Grand maktabi",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Pazandachilik darsi",
    "ru": "Урок кулинарии",
    "en": "A cookery lesson"
   }
  },
  "9VweHLVxzeE": {
   "ch": "E-KASB UZ",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Qandolatchilik darslari (onlayn kasb o‘rganish)",
    "ru": "Уроки кондитерского дела (онлайн-профессия)",
    "en": "Confectionery lessons (learn a trade online)"
   }
  },
  "TIaHrAS9Nq4": {
   "ch": "Buxgalteriya Uz",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Buxgalteriya: 1C dasturi, 1-dars",
    "ru": "Бухгалтерия: программа 1С, урок 1",
    "en": "Accounting: the 1C program, lesson 1"
   }
  },
  "O81iPt4YX3g": {
   "ch": "Afzal Raximov | Milliy hisobchi",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "1C 8.3 dasturini 0 dan o‘rnatish",
    "ru": "Установка 1С 8.3 с нуля",
    "en": "Installing 1C 8.3 from scratch"
   }
  },
  "aiXbe4ZlQkI": {
   "ch": "Amu Web school",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "SMM va onlayn savdo: 1-dars",
    "ru": "SMM и онлайн-торговля: урок 1",
    "en": "SMM and online selling: lesson 1"
   }
  },
  "bNwvF-AWXk4": {
   "ch": "Skills Lessons",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Zamonaviy kashtachilik san’ati (chekma kashta)",
    "ru": "Современное искусство вышивки",
    "en": "Modern embroidery (chekma kashta)"
   }
  },
  "pwbY8Tcbyqs": {
   "ch": "Alpomish Media",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Nurota kashtachiligi: hunarmand ustalar tajribasi",
    "ru": "Нуратинская вышивка: опыт мастериц",
    "en": "Nurota embroidery: craftswomen at work"
   }
  },
  "V98sNMEy3wE": {
   "ch": "Speedo_uz",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Ingliz tili 0 dan: alifbo (1-dars)",
    "ru": "Английский с нуля: алфавит (урок 1)",
    "en": "English from zero: the alphabet (lesson 1)"
   }
  },
  "Q-pLA3RPvwo": {
   "ch": "Ibrohim Pro",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Ingliz tilini mustaqil 0 dan o‘rganish: harflar",
    "ru": "Самостоятельное изучение английского с нуля: буквы",
    "en": "Learning English on your own: the letters"
   }
  },
  "SLZcrwp5zLI": {
   "ch": "Qizlar akademiyasi",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Bolalar psixologiyasi: 1 yoshdan 3 yoshgacha davr",
    "ru": "Детская психология: период от 1 до 3 лет",
    "en": "Child psychology: from age one to three"
   }
  },
  "CQvn4yjceJQ": {
   "ch": "Kun.uz",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Ota-onalar uchun muhim tavsiyalar (bolalar psixologi)",
    "ru": "Важные советы родителям (детский психолог)",
    "en": "Key advice for parents (a child psychologist)"
   }
  },
  "VXOrUNDHkbk": {
   "ch": "O‘ynab o‘rganamiz",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Bu so‘zlarni farzandingizga aytmang",
    "ru": "Эти слова нельзя говорить ребёнку",
    "en": "Words you should never say to your child"
   }
  },
  "u68tS2Zc1ts": {
   "ch": "Hayotiy tajriba",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Farzand bilan to‘g‘ri muomala qilish usullari",
    "ru": "Как правильно общаться с ребёнком",
    "en": "How to communicate with your child"
   }
  },
  "h-pbf6-sDJc": {
   "ch": "Hayotiy tajriba",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Farzandga o‘zini himoya qilishni o‘rgatish",
    "ru": "Учим ребёнка защищать себя",
    "en": "Teaching a child to protect themselves"
   }
  },
  "_5FZNKpUn10": {
   "ch": "Hayotiy tajriba",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Bolaga qo‘rquvlarini yengishni o‘rgatamiz",
    "ru": "Учим ребёнка преодолевать страхи",
    "en": "Helping a child overcome their fears"
   }
  },
  "cULMpX4ezS0": {
   "ch": "Meva-sabzavot",
   "vlang": "uz",
   "official": false,
   "t": {
    "uz": "Issiqxonada qulupnay yetishtirish",
    "ru": "Выращивание клубники в теплице",
    "en": "Growing strawberries in a greenhouse"
   }
  },
  "Uq0zKR5RGrw": {
   "ch": "TerAIRI masofaviy ta’lim",
   "vlang": "uz",
   "official": true,
   "t": {
    "uz": "Issiqxonada sabzavot urug‘i va ko‘chati yetishtirish",
    "ru": "Выращивание семян и рассады овощей в теплице",
    "en": "Growing vegetable seeds and seedlings in a greenhouse"
   }
  }
 }
};
