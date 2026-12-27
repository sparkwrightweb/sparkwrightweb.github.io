/* ============================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   One copy of this folder = one dentist's website.
   uz = Uzbek text, ru = Russian text. Keep the quotes and commas.
   ============================================================ */

const DOCTOR = {
  demo: true,          // change to false when all details are real (hides the "sample" note)

  clinic:  "Tabassum Dental",
  address: { uz: "Toshkent shahri", ru: "г. Ташкент" },
  map:     "",         // paste a Google Maps, 2GIS or Yandex link

  name:    { uz: "Dr. Rustam", ru: "Д-р Рустам" },
  job:     { uz: "Stomatolog-jarroh", ru: "Стоматолог-хирург" },
  years:   12,          // years of experience
  about:   { uz: "Tish oldirish va implant bo‘yicha maslahat.",
             ru: "Удаление зубов и консультации по имплантам." },
  phone:    "+998 00 000 00 02",
  bot:      "https://t.me/tistnedbot?start=doctor2",        // e.g. "https://t.me/YOUR_BOT?start=doctor2". When set, booking happens in the bot
  telegram: "",        // username without @. Bookings open as a message to this account

  photo:   "",         // e.g. "photo.jpg" (put the file in this folder). Empty = drawing
  drawing: 2,          // which drawing to show when there is no photo: 1, 2 or 3
  gallery: [],         // photos of the clinic or of work, e.g. ["1.jpg", "2.jpg"]. Empty = section hidden.
                       // Use a patient's photo only if the patient agreed to it.

  days:  [1, 2, 3, 4, 5],   // working days: 1 = Monday ... 6 = Saturday, 0 = Sunday
  from:  "10:00",
  to:    "19:00",
  lunch: ["14:00", "15:00"],   // use [] for no break
  off:   [],                   // single days off, e.g. ["2027-01-01"]
  daysAhead: 14,               // how many days ahead patients can book

  pricesFrom: true,            // true shows "from 300 000", false shows the exact price
  // price in so'm (0 = "price after the check-up"), min = how many minutes it takes
  services: [
    { uz: "Ko‘rik va maslahat", ru: "Осмотр и консультация", price: 100000, min: 30 },
    { uz: "Tish oldirish", ru: "Удаление зуба", price: 250000, min: 60 },
    { uz: "Implant bo‘yicha maslahat", ru: "Консультация по имплантам", price: 0, min: 30 }
  ],

  // how the first visit goes. Ask the dentist if this is true for them, and change it if not
  steps: [
    { uz: ["Ko‘rik", "Shifokor tishlaringizni ko‘radi va nima bezovta qilayotganini so‘raydi."],
      ru: ["Осмотр", "Врач осмотрит зубы и спросит, что вас беспокоит."] },
    { uz: ["Reja va narx", "Nima qilish kerakligi va qancha turishini davolashdan oldin bilasiz."],
      ru: ["План и цена", "Вы узнаете, что нужно сделать и сколько это стоит, ещё до лечения."] },
    { uz: ["Davolash", "Rozi bo‘lsangiz, davolash boshlanadi yoki qulay kun tanlanadi."],
      ru: ["Лечение", "Если вы согласны, начинаем лечение или выбираем удобный день."] }
  ]
};
