import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/brand";
import { ScreenshotCarousel } from "@/components/screenshot-carousel";
import { TELEGRAM_HANDLE, TELEGRAM_URL, getTutorBotOpenUrl } from "@/lib/site";
import { telegramBotScreenshots } from "@/lib/telegram-bot-case";

const tutorBotUrl = getTutorBotOpenUrl();

export const metadata: Metadata = {
  title: "Кейс: бот для репетитора в Telegram",
  description:
    "Пример работы LiCode: Telegram‑бот для репетитора — сценарии, скриншоты, ссылка на демо.",
};

export default function TelegramBotCasePage() {
  const slides = telegramBotScreenshots.map((s) => ({ ...s }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/80 to-white text-zinc-950">
      <header className="border-b border-sky-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <Link href="/" className="text-sm font-bold tracking-tight text-zinc-950 hover:text-zinc-700">
            ← {SITE_NAME}
          </Link>
          <a
            href={tutorBotUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-sky-700 underline-offset-4 hover:underline"
          >
            Открыть бота в Telegram
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">Пример работы</p>
        <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
          Telegram‑бот для репетитора
        </h1>
        <p className="mt-4 text-pretty text-lg leading-8 text-zinc-600">
          Это <strong className="font-semibold text-zinc-800">пример реализованной работы</strong>, а не «бот для заявок
          вообще»: сценарий под занятия, запись, напоминания и общение ученика (или родителя) с репетитором в привычном
          мессенджере. Ниже — описание и карусель скриншотов; самого бота можно открыть по ссылке.
        </p>

        <section className="mt-12 space-y-6" aria-labelledby="bot-task">
          <h2 id="bot-task" className="text-lg font-bold">
            Задача
          </h2>
          <p className="text-sm leading-7 text-zinc-600">
            Упростить рутину вокруг уроков: быстрый старт диалога, понятные шаги без регистрации на сайте, напоминания и
            понятный итог действия — с телефона.
          </p>
        </section>

        <section className="mt-10 space-y-6" aria-labelledby="bot-solution">
          <h2 id="bot-solution" className="text-lg font-bold">
            Решение
          </h2>
          <ul className="list-inside list-disc space-y-2 text-sm leading-7 text-zinc-600">
            <li>Старт и меню под контекст репетиторства, а не абстрактная «заявка».</li>
            <li>Сценарии: запись, вопрос, материалы или напоминание — по логике, которую вы закладываете в бота.</li>
            <li>Подтверждения и понятные следующие шаги для пользователя.</li>
            <li>При необходимости — выгрузка в таблицу или уведомление репетитору в Telegram.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="bot-shots">
          <h2 id="bot-shots" className="text-lg font-bold">
            Скриншоты из чата
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Реальные экраны из переписки с ботом — запись, расписание, слоты.
          </p>
          <div className="mt-8">
            <ScreenshotCarousel items={slides} glowColor="blue" narrow plain />
          </div>
        </section>

        <section
          className="mt-14 rounded-2xl border border-sky-200/90 bg-sky-50/70 p-6 md:p-8"
          aria-labelledby="bot-cta"
        >
          <h2 id="bot-cta" className="text-lg font-bold">
            Нужен бот под ваш формат занятий?
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Опишите, как вы работаете с учениками — предложу сценарий и объём работ.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={tutorBotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white transition hover:bg-zinc-900"
            >
              Открыть бота в Telegram ↗
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-full border border-sky-300 bg-white px-6 text-sm font-semibold text-sky-900 transition hover:bg-sky-50"
            >
              Написать мне — {TELEGRAM_HANDLE}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
