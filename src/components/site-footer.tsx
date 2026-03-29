import Link from "next/link";
import { SITE_NAME } from "@/lib/brand";
import { CONTACT_EMAIL, TELEGRAM_HANDLE, TELEGRAM_URL, getMailtoHref } from "@/lib/site";

const footerMail = getMailtoHref();

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-fuchsia-200/50 bg-white/55 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6 py-8 md:py-10 md:text-center">
        <div className="md:mx-auto md:max-w-lg">
          <Link href="#top" className="text-base font-bold text-violet-900">
            {SITE_NAME}
          </Link>
          <p className="mt-2 text-sm text-violet-800/80">
            Сайты, боты и приложения под ваши задачи. Пишите — отвечу и предложу следующий шаг.
          </p>
          <div className="mt-4 flex flex-col gap-2 text-sm md:items-center">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-fuchsia-600 underline-offset-4 hover:text-fuchsia-700 hover:underline"
            >
              Telegram: {TELEGRAM_HANDLE}
            </a>
            {footerMail ? (
              <a
                href={footerMail}
                className="w-fit font-medium text-violet-800/90 underline-offset-4 hover:text-violet-950 hover:underline md:mx-auto"
              >
                {CONTACT_EMAIL.trim()}
              </a>
            ) : null}
          </div>
        </div>
        <div className="mt-8 flex flex-col items-start gap-2 border-t border-fuchsia-100/80 pt-6 sm:flex-row sm:items-center sm:justify-between md:justify-center md:gap-6">
          <p className="text-xs text-violet-400">
            © {new Date().getFullYear()} {SITE_NAME}. Все права защищены.
          </p>
          <Link href="/privacy" className="text-xs text-violet-400 underline-offset-4 hover:text-fuchsia-600 hover:underline">
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
