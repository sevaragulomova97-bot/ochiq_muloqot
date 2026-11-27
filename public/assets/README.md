# assets/

## hero.png — bosh sahifadagi tasvir

Hozirgi tasvir: **adolat tarozisi** (foni shaffof PNG, 585 × 618 px, ~32 KB).
`public/js/config.js` da shunday ulangan:

```js
heroImage: "assets/hero.png",
```

### Boshqa surat qo'yish

1. Faylni shu papkaga tashlang (masalan `hero2.png`)
2. `config.js` dagi nomni o'zgartiring: `heroImage: "assets/hero2.png",`

**Tavsiyalar**
- **Foni shaffof PNG** eng chiroyli ko'rinadi — surat binafsha fonga
  quyilgandek joylashadi. Oq yoki bej fonli surat to'rtburchak bo'lib ajralib
  turadi.
- O'lcham: eni 600–860 px (balandligi ixtiyoriy, nisbati saqlanadi)
- Hajmi 400 KB dan oshmasin — sayt tez ochilishi uchun
- Soya qo'shish shart emas: CSS `drop-shadow` orqali avtomatik qo'yiladi va
  u shaffof chetlarga mos tushadi

**Muhim:** surat bo'lmasa yoki yuklanmasa, sayt buzilmaydi — o'rnini
o'rnatilgan SVG chizma (xuddi shu tarozi, sayt ranglarida) egallaydi.
Buni sinash uchun `config.js` da `heroImage: ""` qilib qo'ying.

> Diqqat: boshqa odamlarning surati yoki mualliflik huquqi himoyalangan
> rasmni ruxsatsiz joylamang. Litsenziyasi ochiq rasm (Unsplash, Pexels)
> yoki o'zingiz tayyorlagan tasvirdan foydalaning.

## favicon.svg
Brauzer yorlig'idagi belgi. O'zgartirsangiz, `index.html` dagi
`<link rel="icon">` manzili ham mos bo'lsin.
