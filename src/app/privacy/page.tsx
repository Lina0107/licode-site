import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_NAME } from "@/lib/brand";
import { TELEGRAM_URL, TELEGRAM_HANDLE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Политика конфиденциальности — ${SITE_NAME}`,
  description: "Сайт не собирает персональные данные, не использует куки и не передаёт информацию третьим лицам.",
};

const UPDATED = "28 марта 2026 г.";

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-sans text-violet-950">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-50/95 via-violet-50/92 to-cyan-50/94" aria-hidden />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />

        <main className="flex-1">
          <div className="mx-auto max-w-2xl px-6 py-14 md:py-20">
            <nav className="mb-8 text-sm text-violet-800/60">
              <Link href="/" className="underline-offset-4 hover:text-fuchsia-600 hover:underline">
                Главная
              </Link>
              <span className="mx-2 text-violet-400">/</span>
              <span>Политика конфиденциальности</span>
            </nav>

            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              Политика конфиденциальности
            </h1>
            <p className="mt-3 text-sm text-violet-800/55">Обновлено: {UPDATED}</p>

            <div className="mt-10 space-y-8 text-justify text-[1.0625rem] leading-[1.75] text-violet-800/85">

              <section>
                <h2 className="mb-3 text-lg font-bold text-violet-950">1. Кто несёт ответственность</h2>
                <p>
                  Настоящая политика относится к сайту <strong>{SITE_NAME}</strong> (далее — «сайт»),
                  которым управляет индивидуальный разработчик Ангелина (Лина). По всем вопросам,
                  связанным с обработкой данных, обращайтесь в Telegram:{" "}
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-fuchsia-600 underline-offset-4 hover:text-fuchsia-700 hover:underline"
                  >
                    {TELEGRAM_HANDLE}
                  </a>
                  .
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-lg font-bold text-violet-950">2. Какие данные собираются</h2>
                <p>
                  Сайт является статическим и <strong>не собирает никаких персональных данных</strong>.
                  На сайте отсутствуют: формы регистрации или авторизации, формы обратной связи, формы
                  подписки, а также любые другие механизмы ввода личной информации.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-lg font-bold text-violet-950">3. Куки и трекеры</h2>
                <p>
                  Сайт <strong>не использует куки</strong> (cookie-файлы) — ни технические, ни
                  аналитические, ни маркетинговые. Сторонние скрипты отслеживания (Google Analytics,
                  Яндекс Метрика, пиксели и т.&nbsp;п.) на сайте не подключены. Шрифты загружаются
                  из собственного хостинга сайта и не обращаются к серверам Google или других третьих
                  сторон.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-lg font-bold text-violet-950">4. Внешние ссылки</h2>
                <p>
                  На сайте есть ссылки на внешние ресурсы: Telegram, visulit.com и другие. После
                  перехода по ссылке вы покидаете сайт {SITE_NAME}, и к вам применяется политика
                  конфиденциальности соответствующего ресурса. Мы не контролируем и не несём
                  ответственности за обработку данных на сторонних сайтах.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-lg font-bold text-violet-950">5. Как вы связываетесь с нами</h2>
                <p>
                  Если вы напишете в Telegram или на почту по собственной инициативе, сообщение и
                  контактные данные будут использованы исключительно для ответа на ваш запрос.
                  Они не передаются третьим лицам, не используются для рассылок и не хранятся в
                  базах данных — только в переписке мессенджера или почтового сервиса, которым вы
                  воспользовались.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-lg font-bold text-violet-950">6. Изменения политики</h2>
                <p>
                  Мы можем обновлять этот документ при изменении функциональности сайта. Актуальная
                  версия всегда доступна по адресу <code className="rounded bg-fuchsia-50 px-1.5 py-0.5 text-sm">/privacy</code>.
                  Дата последнего обновления указана в начале страницы.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-lg font-bold text-violet-950">7. Контакт</h2>
                <p>
                  Если у вас есть вопросы по этой политике — напишите в Telegram:{" "}
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-fuchsia-600 underline-offset-4 hover:text-fuchsia-700 hover:underline"
                  >
                    {TELEGRAM_HANDLE}
                  </a>
                  .
                </p>
              </section>

            </div>

            <div className="mt-12 border-t border-fuchsia-100/80 pt-8">
              <Link
                href="/"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-fuchsia-200/50 bg-white/70 px-5 text-sm font-semibold text-violet-900 shadow-sm backdrop-blur transition hover:bg-white"
              >
                <span>←</span> На главную
              </Link>
            </div>
          </div>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
