/* ============================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   One copy of this folder = one barber's website.
   uz = Uzbek text, ru = Russian text. Keep the quotes and commas.
   ============================================================ */

const BARBER = {
  demo: true,          // change to false when all details are real (hides the "sample" note)

  shop:    "Qaychi Barbershop",
  address: { uz: "Toshkent shahri", ru: "г. Ташкент" },
  map:     "",         // paste a Google Maps, 2GIS or Yandex link

  name:    { uz: "Aziz", ru: "Азиз" },
  years:   8,          // years of experience
  about:   { uz: "Klassik soch turmaklari, silliq feyd va soqolga shakl berish.",
             ru: "Классические стрижки, плавный фейд и оформление бороды." },
  phone:    "+998 00 000 00 01",
  bot: "https://t.me/Barber132_bot?start=barber1",             // e.g. "https://t.me/YOUR_BOT?start=barber1". When set, booking happens in the bot
  telegram: "",        // username without @. Bookings open as a message to this account

  photo:   "",         // e.g. "photo.jpg" (put the file in this folder). Empty = drawing
  drawing: 1,          // which drawing to show when there is no photo: 1, 2, 3 or 4
  gallery: [],         // e.g. ["cut1.jpg", "cut2.jpg", "cut3.jpg", "cut4.jpg"]. Empty = drawings

  days:  [1, 2, 3, 4, 5, 6],   // working days: 1 = Monday ... 6 = Saturday, 0 = Sunday
  from:  "09:00",
  to:    "20:00",
  lunch: ["13:00", "14:00"],   // use [] for no break
  off:   [],                   // single days off, e.g. ["2027-01-01"]
  daysAhead: 10,               // how many days ahead customers can book

  // price in so'm, min = how many minutes it takes. Add or delete lines freely.
  services: [
    { uz: "Soch olish",           ru: "Стрижка",           price: 60000,  min: 40 },
    { uz: "Soqolga shakl berish", ru: "Оформление бороды", price: 50000,  min: 30 },
    { uz: "Soch va soqol",        ru: "Стрижка и борода",  price: 100000, min: 60 },
    { uz: "Bolalar soch turmagi", ru: "Детская стрижка",   price: 50000,  min: 30 }
  ]
};
