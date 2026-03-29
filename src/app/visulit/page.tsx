import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/brand";
import { ScreenshotCarousel } from "@/components/screenshot-carousel";
import { VisulitLiveLink } from "@/components/visulit-live-link";
import { TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/site";
import { visulitScreenshots } from "@/lib/visulit-case";

export const metadata: Metadata = {
  title: "VisuLit — мой продукт",
  description:
    "VisuLit: веб‑продукт для книг и портретов персонажей. LiCode, живой сайт — visulit.com.",
};

export default function VisulitCasePage() {
  const slides = visulitScreenshots.map((s) => ({ ...s }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white text-zinc-950">
      <header className="border-b border-zinc-200/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <Link href="/" className="text-sm font-bold tracking-tight text-zinc-950 hover:text-zinc-700">
            ← {SITE_NAME}
          </Link>
          <VisulitLiveLink className="text-sm font-semibold text-violet-700 underline-offset-4 hover:underline" />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">Мой продукт</p>
        <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">VisuLit</h1>
        <p className="mt-4 text-pretty text-lg leading-8 text-zinc-600">
          <a
            href="https://visulit.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-violet-700 underline-offset-4 hover:underline"
          >
            visulit.com
          </a>{" "}
          — <strong className="font-semibold text-zinc-800">моя разработка</strong>: веб‑продукт, который извлекает из
          текста книги списки персонажей и цитаты об их внешности (из оригинального текста, без выдумок), а затем помогает
          собирать промпты для фотореалистичных портретов — с поиском книги, подготовкой «каста», своим персонажем и
          историей генераций. Ниже — суть идеи и ссылки на живой сайт.
        </p>

        <section className="mt-12 space-y-6" aria-labelledby="visulit-idea">
          <h2 id="visulit-idea" className="text-lg font-bold">
            Идея
          </h2>
          <p className="text-sm leading-7 text-zinc-600">
            Дать читателям опору на строки из книги и быстрый цикл: найти персонажа → увидеть цитаты → сгенерировать и
            править портрет. Интерфейс заточен под ясные шаги (книга, каст, свой персонаж, промпт, история) и работу с
            телефона и десктопа.
          </p>
        </section>

        <section className="mt-10 space-y-6" aria-labelledby="visulit-tech">
          <h2 id="visulit-tech" className="text-lg font-bold">
            Что сделано
          </h2>
          <ul className="list-inside list-disc space-y-2 text-sm leading-7 text-zinc-600">
            <li>Полноценный веб‑интерфейс продукта: поиск книги, подготовка, каст, добавление персонажа, конструктор промпта.</li>
            <li>Акцент на цитатах из текста и прозрачной логике FAQ (почему такие цитаты, регенерация и т.д.).</li>
            <li>Продакшн доступен на{" "}
              <a
                href="https://visulit.com/"
                className="font-medium text-violet-700 underline-offset-2 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                visulit.com
              </a>
              — откройте и пройдите сценарий сами.
            </li>
          </ul>
        </section>

        {slides.length > 0 ? (
          <section className="mt-12" aria-labelledby="case-shots">
            <h2 id="case-shots" className="text-lg font-bold">
              Скриншоты
            </h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              Листайте стрелками или точками — главная, поиск книги и конструктор промпта.
            </p>
            <div className="mt-8">
              <ScreenshotCarousel items={slides} plain />
            </div>
          </section>
        ) : null}

        <section className="mt-14 rounded-2xl border border-violet-200/80 bg-violet-50/60 p-6 md:p-8" aria-labelledby="case-cta">
          <h2 id="case-cta" className="text-lg font-bold">
            Нужен похожий продукт?
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Живой продукт — на visulit.com, посмотрите сами. Если нужна похожая разработка — напишите в Telegram.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <VisulitLiveLink className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white transition hover:bg-zinc-900">
              Открыть visulit.com ↗
            </VisulitLiveLink>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-full border border-violet-200 bg-white px-6 text-sm font-semibold text-violet-900 transition hover:bg-violet-50"
            >
              Написать мне — {TELEGRAM_HANDLE}
            </a>
            <Link
              href="/#contact"
              className="inline-flex h-11 items-center justify-center rounded-full border border-fuchsia-200 bg-fuchsia-50/80 px-6 text-sm font-semibold text-violet-900 transition hover:bg-fuchsia-100/80"
            >
              Обсудить разработку
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
