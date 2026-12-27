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

  name:    { uz: "Dr. Kamola", ru: "Д-р Камола" },
  job:     { uz: "Stomatolog", ru: "Стоматолог" },
  years:   9,          // years of experience
  about:   { uz: "Tishlarni davolash, tish oldirish va professional tozalash.",
             ru: "Лечение и удаление зубов, профессиональная чистка." },
  phone:    "+998 00 000 00 01",
  bot:      "https://t.me/tistnedbot?start=doctor1",        // e.g. "https://t.me/YOUR_BOT?start=doctor1". When set, booking happens in the bot
  telegram: "",        // username without @. Bookings open as a message to this account

  photo:   "",         // e.g. "photo.jpg" (put the file in this folder). Empty = drawing
  drawing: 1,          // which drawing to show when there is no photo: 1, 2 or 3
  gallery: [],         // photos of the clinic or of work, e.g. ["1.jpg", "2.jpg"]. Empty = section hidden.
                       // Use a patient's photo only if the patient agreed to it.

  days:  [1, 2, 3, 4, 5, 6],   // working days: 1 = Monday ... 6 = Saturday, 0 = Sunday
  from:  "09:00",
  to:    "18:00",
  lunch: ["13:00", "14:00"],   // use [] for no break
  off:   [],                   // single days off, e.g. ["2027-01-01"]
  daysAhead: 14,               // how many days ahead patients can book

  pricesFrom: true,            // true shows "from 300 000", false shows the exact price
  // price in so'm (0 = "price after the check-up"), min = how many minutes it takes
  services: [
    { uz: "Ko‘rik va maslahat", ru: "Осмотр и консультация", price: 100000, min: 30 },
    { uz: "Kariesni davolash", ru: "Лечение кариеса", price: 300000, min: 60 },
    { uz: "Tish kanalini davolash", ru: "Лечение каналов", price: 600000, min: 90 },
    { uz: "Tish oldirish", ru: "Удаление зуба", price: 250000, min: 60 },
    { uz: "Professional tozalash", ru: "Профессиональная чистка", price: 350000, min: 60 }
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
