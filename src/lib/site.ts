export const TELEGRAM_URL = "https://t.me/AngelinaHa";
export const TELEGRAM_HANDLE = "@AngelinaHa";

/**
 * Почта для связи. Пустая строка — на сайте предложат запросить адрес в Telegram.
 * Пример: "hello@example.com"
 */
export const CONTACT_EMAIL = "";

/**
 * Телефон не обязателен: многие не публикуют из‑за спама и звонков «не по делу».
 * Если готовы принимать звонки — укажите номер в формате для ссылки (только цифры и +), например +79001234567.
 */
export const CONTACT_PHONE_TEL = "";

/** Как номер показывается на сайте, например +7 (900) 123-45-67 */
export const CONTACT_PHONE_TEXT = "";

export function getMailtoHref(): string | null {
  const e = CONTACT_EMAIL.trim();
  if (!e) return null;
  return `mailto:${e}?subject=${encodeURIComponent("Сообщение с сайта LiCode")}`;
}

/** Страница проекта на этом сайте (описание + карусель скриншотов) */
export const VISULIT_PATH = "/visulit";

/** Копия одностраничника Visulit внутри репозитория (если нет отдельного домена — открывается по кнопке «На сайт») */
export const VISULIT_DEMO_PATH = "/visulit/demo";

/**
 * Публичный URL продукта Visulit в продакшене.
 * Пустая строка — кнопка «На сайт» ведёт на внутреннее превью {VISULIT_DEMO_PATH}.
 */
export const VISULIT_PRODUCT_URL = "https://visulit.com/";

export function getVisulitLiveHref(): string {
  const u = VISULIT_PRODUCT_URL.trim();
  return u || VISULIT_DEMO_PATH;
}

export function isVisulitLiveExternal(): boolean {
  return Boolean(VISULIT_PRODUCT_URL.trim());
}

/** Кейс Telegram‑бота (описание + карусель) */
export const TELEGRAM_BOT_CASE_PATH = "/telegram-bot";

/**
 * Ссылка на демо бота в кейсе «репетитор» (кнопки «Открыть бота» / «в Telegram»).
 * Пустая строка — открывается тот же адрес, что и личный контакт (TELEGRAM_URL).
 */
export const TUTOR_BOT_TELEGRAM_URL = "https://t.me/elyaespanol_bot";

export function getTutorBotOpenUrl(): string {
  return TUTOR_BOT_TELEGRAM_URL.trim() || TELEGRAM_URL;
}
