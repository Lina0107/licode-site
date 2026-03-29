/**
 * Скриншоты бота — файлы в public/portfolio/telegram-bot-0*.png
 */
export const telegramBotScreenshots = [
  {
    src: "/portfolio/telegram-bot-01-start.png",
    alt: "Telegram — старт бота: команды ученика",
    caption:
      "/start: приветствие, команды (/book, /my, /cancel, /balance), как записаться и как преподаватель начисляет уроки.",
    width: 390,
    height: 844,
  },
  {
    src: "/portfolio/telegram-bot-02-book.png",
    alt: "Telegram — запись на слот и мои занятия",
    caption: "/book: выбор свободного слота; /my — ваши запланированные занятия.",
    width: 390,
    height: 844,
  },
  {
    src: "/portfolio/telegram-bot-03-setlessons.png",
    alt: "Telegram — выбор ученика",
    caption: "/setlessons: список учеников с кнопками для обновления остатка уроков.",
    width: 390,
    height: 844,
  },
  {
    src: "/portfolio/telegram-bot-04-schedule.png",
    alt: "Telegram — свободные слоты и расписание",
    caption: "/freeslots и /schedule: свободное окно и полное расписание.",
    width: 390,
    height: 844,
  },
] as const;
