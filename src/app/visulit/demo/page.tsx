import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/brand";
import { TELEGRAM_HANDLE, TELEGRAM_URL, VISULIT_PATH } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visulit — превью в проекте",
  description:
    "Копия одностраничника продукта Visulit внутри репозитория. Основной сайт — по ссылке из site.ts.",
};

const services = [
  {
    title: "Визуальная концепция",
    text: "Настроение, референсы и каркас будущего интерфейса до вёрстки.",
  },
  {
    title: "Оформление презентаций",
    text: "Слайды для питчей и отчётов: читаемо на экране и в печати.",
  },
  {
    title: "Сопровождение запуска",
    text: "Мелкие правки после старта, чтобы первый контакт с продуктом выглядел цельно.",
  },
] as const;

export default function VisulitDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 text-zinc-950">
      <header className="border-b border-zinc-200/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-6 py-4">
          <span className="text-lg font-bold tracking-tight">Visulit</span>
          <div className="flex flex-wrap items-center justify-end gap-3 text-sm">
            <Link
              href={VISULIT_PATH}
              className="font-medium text-violet-700 underline-offset-4 hover:underline"
            >
              Кейс и скриншоты
            </Link>
            <Link
              href="/"
              className="font-medium text-zinc-600 underline-offset-4 transition hover:text-zinc-950 hover:underline"
            >
              ← {SITE_NAME}
            </Link>
          </div>
        </div>
      </header>

      <p className="mx-auto max-w-2xl px-6 pt-4 text-center text-xs text-zinc-500">
        Страница продукта <strong className="text-zinc-700">Visulit</strong> внутри этого проекта (превью). Если у Visulit
        свой домен — откройте его с{" "}
        <Link href="/visulit" className="font-medium text-violet-700 underline-offset-4 hover:underline">
          страницы проекта
        </Link>{" "}
        или пропишите <code className="rounded bg-zinc-100 px-1">VISULIT_PRODUCT_URL</code> в{" "}
        <code className="rounded bg-zinc-100 px-1">site.ts</code>. Портфолио автора — на{" "}
        <Link href="/" className="font-medium text-violet-700 underline-offset-4 hover:underline">
          главной
        </Link>
        .
      </p>

      <main className="mx-auto max-w-2xl px-6 py-12 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">Сайт‑визитка</p>
        <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight md:text-5xl">Visulit</h1>
        <p className="mt-5 text-pretty text-lg leading-8 text-zinc-600">
          Небольшая студия визуального оформления для digital‑продуктов. Делаем понятную подачу без лишнего шума —
          чтобы вашему предложению доверяли с первого экрана.
        </p>

        <section className="mt-14" aria-labelledby="visulit-demo-services">
          <h2 id="visulit-demo-services" className="text-sm font-bold uppercase tracking-wide text-zinc-500">
            Чем полезны
          </h2>
          <ul className="mt-6 space-y-6">
            {services.map((s) => (
              <li key={s.title} className="border-l-2 border-violet-200 pl-5">
                <h3 className="font-bold">{s.title}</h3>
                <p className="mt-1 text-sm leading-6 text-zinc-600">{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm" aria-labelledby="visulit-demo-cta">
          <h2 id="visulit-demo-cta" className="text-lg font-bold">
            Связаться
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Это превью продукта Visulit. Заказать похожий сайт или бота — напишите автору.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/#contact"
              className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-950 px-6 text-sm font-semibold text-white transition hover:bg-zinc-900"
            >
              Заказать у {SITE_NAME}
            </Link>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50"
            >
              Telegram {TELEGRAM_HANDLE}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-white/80 py-8 text-center">
        <p className="mx-auto max-w-md px-6 text-xs leading-5 text-zinc-500">
          Превью продукта <span className="font-semibold text-zinc-700">Visulit</span>. Карусель и кнопка «на сайт» — на{" "}
          <Link href={VISULIT_PATH} className="font-medium text-violet-700 underline-offset-4 hover:underline">
            странице проекта
          </Link>
          .
        </p>
      </footer>
    </div>
  );
}
