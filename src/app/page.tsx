import { CelestialSphere } from "@/components/ui/celestial-sphere";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { aboutSection, authorDisplayName, heroSubtitle } from "@/lib/about";
import { SITE_NAME } from "@/lib/brand";
import { ScreenshotCarousel } from "@/components/screenshot-carousel";
import { VisulitLiveLink } from "@/components/visulit-live-link";
import { telegramBotScreenshots } from "@/lib/telegram-bot-case";
import { visulitScreenshots } from "@/lib/visulit-case";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_TEL,
  CONTACT_PHONE_TEXT,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
  getMailtoHref,
  getTutorBotOpenUrl,
} from "@/lib/site";

const services = [
  {
    title: "Сайты и лендинги",
    text: "От одностраничника до многостраничного сайта: структура, тексты, адаптив, скорость и базовая SEO‑гигиена.",
  },
  {
    title: "Telegram‑боты",
    text: "Сценарии, оплаты, заявки, рассылки, интеграции с таблицами и CRM — по вашему процессу.",
  },
  {
    title: "MVP‑приложения",
    text: "Быстрый запуск продукта: экраны, логика, данные. Чтобы проверить гипотезу без лишнего бюджета.",
  },
] as const;

const steps = [
  {
    title: "Бриф",
    text: "Собираем задачу: вы описываете запрос, я задаю уточняющие вопросы — цель, аудитория, сроки, ограничения и что считаем успехом. Обычно это переписка в Telegram или на почте.",
  },
  {
    title: "План и договорённости",
    text: "Отправляю состав работ, этапы, сроки и стоимость письменно — до старта видно, что будет сделано и за что платите.",
  },
  {
    title: "Этапы и правки",
    text: "Показываю промежуточные версии, собираю обратную связь в переписке и подстраиваюсь, пока результат не совпадёт с ожиданиями.",
  },
  {
    title: "Сдача и поддержка",
    text: "Передаю доступы и короткую инструкцию. Если нужно сопровождение или доработки — договариваемся отдельно.",
  },
] as const;

const tutorBotOpenUrl = getTutorBotOpenUrl();

const visulitSlides = visulitScreenshots.map((s) => ({ ...s }));
const botSlides = telegramBotScreenshots.map((s) => ({ ...s }));

const faq = [
  {
    q: "Сколько обычно длится проект?",
    a: "Ориентиры такие: простой лендинг или одна страница — часто от нескольких рабочих дней до одной–двух недель. Сайт посложнее или бот с ветвящимся сценарием — обычно от примерно одной до трёх недель, точнее после того как набросаем задачу в переписке. Небольшое веб‑приложение или проверка идеи в виде минимального продукта — сильно зависит от функций; после уточняющих сообщений дам вилку по срокам и этапам.",
  },
  {
    q: "Как обычно устроена оплата и формат работы?",
    a: "Если объём работ можно чётко описать до старта — удобна фиксированная сумма за весь пакет или за отдельные этапы: вы заранее знаете, что входит и сколько это стоит. Если задача исследовательская, план может меняться по ходу или удобнее идти короткими итерациями — можно договориться об оплате по этапам или с учётом фактически затраченного времени. В переписке выберем вариант, который вам комфортнее.",
  },
  {
    q: "Нужны ли мне тексты и дизайн?",
    a: "Могу опереться на ваши материалы или помочь собрать структуру и тексты в рамках проекта. Визуал — от аккуратного UI до вашего брендбука.",
  },
  {
    q: "Как с вами связаться?",
    a: "Проще всего написать в Telegram — отвечу, задам уточняющие вопросы и предложу следующий шаг. Ник: @AngelinaHa.",
  },
] as const;

const mailtoHref = getMailtoHref();
const phoneTel = CONTACT_PHONE_TEL.trim();
const phoneText = CONTACT_PHONE_TEXT.trim() || phoneTel;
const showPhone = Boolean(phoneTel);

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen w-full overflow-x-hidden font-sans text-violet-950">
      <div className="pointer-events-none fixed inset-0 z-0">
        <CelestialSphere
          hue={292}
          speed={0.2}
          zoom={1.08}
          particleSize={1.8}
          className="absolute inset-0 h-full w-full opacity-[0.34]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-fuchsia-50/95 via-violet-50/92 to-cyan-50/94"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_110%_70%_at_50%_-15%,rgba(251,207,232,0.55),transparent_50%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_100%_80%,rgba(186,230,253,0.45),transparent_45%)]"
          aria-hidden
        />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />

        <main className="flex-1">
          {/* Hero */}
          <section className="mx-auto w-full max-w-6xl px-6 pb-10 pt-16 md:pb-12 md:pt-24" aria-labelledby="hero-title">
            <div className="flex w-full flex-col lg:mx-auto lg:max-w-3xl lg:items-center lg:text-center">
            <p className="inline-flex items-center rounded-full border border-fuchsia-200/50 bg-white/65 px-3 py-1 text-xs font-semibold text-fuchsia-800 shadow-sm shadow-fuchsia-100/40 backdrop-blur-md">
              Сайты • Telegram‑боты • Приложения
            </p>

            <h1 id="hero-title" className="mt-6 text-balance text-5xl font-bold tracking-tighter md:text-7xl lg:text-8xl">
              {authorDisplayName ? (
                <>
                  Привет, я — {authorDisplayName}
                  <br />
                  <span className="bg-gradient-to-b from-fuchsia-500 via-violet-500 to-sky-400 bg-clip-text text-transparent">
                    {SITE_NAME}
                  </span>
                </>
              ) : (
                <>
                  {SITE_NAME}
                  <br />
                  <span className="bg-gradient-to-b from-fuchsia-500 via-violet-500 to-sky-400 bg-clip-text text-transparent">
                    digital reality
                  </span>
                </>
              )}
            </h1>

            <p className="mt-6 w-full max-w-2xl text-pretty text-lg leading-8 text-violet-800/88 lg:mx-auto">{heroSubtitle}</p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:justify-center">
              <a
                className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-400 px-6 text-sm font-semibold text-white shadow-md shadow-fuchsia-200/50 transition hover:from-fuchsia-500 hover:to-violet-500"
                href="#contact"
              >
                Обсудить проект
              </a>
              <a
                className="inline-flex h-12 items-center justify-center rounded-full border-2 border-white/90 bg-white/55 px-6 text-sm font-semibold text-violet-900 shadow-md shadow-fuchsia-100/30 backdrop-blur-md transition hover:bg-white/80"
                href="#portfolio"
              >
                Смотреть работы
              </a>
            </div>
            </div>

            <div className="mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5 lg:items-stretch">
              <div className="rounded-2xl border border-fuchsia-200/45 bg-white/58 p-5 shadow-sm shadow-fuchsia-100/25 backdrop-blur-md">
                <p className="text-left text-xs font-semibold uppercase tracking-wide text-violet-800/80">Сроки</p>
                <div className="mt-3 space-y-2.5 text-justify text-sm leading-relaxed text-violet-900">
                  <p>
                    <span className="font-semibold">Простой лендинг или одна страница</span> — чаще всего от нескольких
                    рабочих дней до примерно одной–двух недель, в зависимости от объёма текста и правок.
                  </p>
                  <p>
                    <span className="font-semibold">Сайт посложнее или бот с развитым сценарием</span> — обычно ориентир
                    от порядка одной до трёх недель; точнее скажу после уточняющих вопросов в переписке.
                  </p>
                  <p>
                    <span className="font-semibold">Небольшое приложение или проверка гипотезы</span> — сроки
                    индивидуальные, разобьём на этапы и зафиксируем, что сдаём и когда.
                  </p>
                  <p className="text-xs text-violet-800/75">Итоговые даты всегда согласуем до старта работ.</p>
                </div>
              </div>
              <div className="rounded-2xl border border-fuchsia-200/45 bg-white/58 p-5 shadow-sm shadow-fuchsia-100/25 backdrop-blur-md">
                <p className="text-left text-xs font-semibold uppercase tracking-wide text-violet-800/80">Формат работы</p>
                <div className="mt-3 space-y-2.5 text-justify text-sm leading-relaxed text-violet-900">
                  <p>
                    <span className="font-semibold">Фиксированная оплата</span> — когда заранее понятен состав работ: вы
                    заранее знаете цену за пакет или за этап.
                  </p>
                  <p>
                    <span className="font-semibold">Поэтапно или с учётом времени</span> — если задача развивается по ходу,
                    удобнее оплачивать этапы или фактические трудозатраты; это обсуждаем открыто до старта.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* About */}
          <section
            id="about"
            className="scroll-mt-20 border-t border-fuchsia-200/45 bg-white/50 py-14 backdrop-blur-sm md:py-20"
            aria-labelledby="about-title"
          >
            <div className="mx-auto max-w-prose px-6">
              <h2 id="about-title" className="text-3xl font-bold tracking-tight md:text-center md:text-4xl">
                {aboutSection.title}
              </h2>
              <div className="mt-6 w-full space-y-4 text-justify text-base leading-[1.75] text-violet-800/85 md:mt-8 md:space-y-5 md:text-[1.0625rem]">
                {aboutSection.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex justify-center md:mt-10">
                <a
                  href="#contact"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-400 px-8 text-sm font-semibold text-white shadow-md shadow-fuchsia-200/45 transition hover:from-fuchsia-500 hover:to-violet-500"
                >
                  Написать по задаче
                </a>
              </div>
            </div>
          </section>

          {/* Services */}
          <section id="services" className="scroll-mt-20 border-t border-fuchsia-200/45 bg-white/40 py-14 backdrop-blur-sm md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mx-auto max-w-2xl text-left md:text-center">
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Услуги</h2>
                <p className="mt-3 text-violet-800/80">
                  Опишите задачу — подберём формат, объём и сроки под ваш случай.
                </p>
              </div>
              <ul className="mt-10 grid gap-5 md:grid-cols-3">
                {services.map((s) => (
                  <li
                    key={s.title}
                    className="flex flex-col rounded-2xl border border-fuchsia-200/40 bg-white/80 p-6 shadow-sm backdrop-blur"
                  >
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-3 flex-1 text-justify text-sm leading-relaxed text-violet-800/80">{s.text}</p>
                    <a
                      href="#contact"
                      className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-fuchsia-600 underline-offset-4 hover:text-fuchsia-700 hover:underline"
                    >
                      Обсудить <span aria-hidden>→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Process */}
          <section id="process" className="scroll-mt-20 py-14 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mx-auto max-w-2xl text-left md:text-center">
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Как работаю</h2>
                <p className="mt-3 text-violet-800/80">
                  Никаких сюрпризов: вы всегда знаете, на каком этапе проект и что дальше.
                </p>
              </div>
              <ol className="mt-10 grid gap-5 md:grid-cols-2 md:gap-6">
                {steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex gap-4 rounded-2xl border border-fuchsia-200/40 bg-white/70 p-6 shadow-sm backdrop-blur"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-400 to-violet-500 text-sm font-bold text-white shadow-md shadow-violet-200/40">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-bold">{step.title}</h3>
                      <p className="mt-2 text-justify text-sm leading-relaxed text-violet-800/80">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Portfolio */}
          <section
            id="portfolio"
            className="scroll-mt-20 border-t border-fuchsia-200/45 bg-white/40 py-14 backdrop-blur-sm md:py-20"
          >
            <div className="mx-auto max-w-6xl px-6">
              <h2 className="text-left text-3xl font-bold tracking-tight md:text-center md:text-4xl">Мои проекты</h2>

              <article className="mt-8 overflow-hidden rounded-2xl border border-violet-200/90 bg-gradient-to-br from-violet-50 via-white to-fuchsia-50/50 shadow-sm">
                <div className="p-8 md:p-10">
                  <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
                    <div className="min-w-0 max-w-xl">
                      <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">Мой продукт</p>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">VisuLit</h3>
                      <p className="mt-3 text-sm leading-6 text-violet-800/80">
                        Веб‑продукт на стыке книг и генеративных портретов: цитаты из текста, каст персонажей, промпты.
                        Живой продукт — на{" "}
                        <a
                          href="https://visulit.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-violet-900 underline-offset-2 hover:underline"
                        >
                          visulit.com
                        </a>
                        .
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:pt-1">
                      <VisulitLiveLink className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border-2 border-violet-400/50 bg-white px-6 text-sm font-semibold text-violet-950 shadow-sm transition hover:border-violet-500 hover:bg-violet-50/90">
                        <span>Открыть visulit.com</span>
                        <span className="text-violet-500" aria-hidden>
                          ↗
                        </span>
                      </VisulitLiveLink>
                      <a
                        href="#contact"
                        className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-400 px-6 text-sm font-semibold text-white shadow-md shadow-fuchsia-200/45 transition hover:from-fuchsia-500 hover:to-violet-500"
                      >
                        Обсудить разработку
                      </a>
                    </div>
                  </div>
                  {visulitSlides.length > 0 ? (
                    <div className="mt-8 border-t border-violet-200/50 pt-8">
                      <ScreenshotCarousel items={visulitSlides} plain />
                    </div>
                  ) : null}
                </div>
              </article>

              <article className="mt-6 overflow-hidden rounded-2xl border border-sky-200/90 bg-gradient-to-br from-sky-50 via-white to-fuchsia-50/50 shadow-sm">
                <div className="p-8 md:p-10">
                  <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
                    <div className="min-w-0 max-w-xl">
                      <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">Пример работы</p>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">Бот для репетитора</h3>
                      <p className="mt-3 text-sm leading-6 text-violet-800/80">
                        Не бот «для заявок вообще», а сценарий под занятия: запись, слоты, расписание. Ниже — скрины из
                        чата; открыть бота — по кнопке.
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:pt-1">
                      <a
                        href={tutorBotOpenUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border-2 border-sky-400/60 bg-white px-6 text-sm font-semibold text-sky-950 shadow-sm transition hover:border-sky-500 hover:bg-sky-50/90"
                      >
                        <span>Открыть в Telegram</span>
                        <span className="text-sky-600" aria-hidden>
                          ↗
                        </span>
                      </a>
                      <a
                        href="#contact"
                        className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-400 px-6 text-sm font-semibold text-white shadow-md shadow-fuchsia-200/45 transition hover:from-fuchsia-500 hover:to-violet-500"
                      >
                        Заказать бота
                      </a>
                    </div>
                  </div>
                  {botSlides.length > 0 ? (
                    <div className="mt-8 border-t border-sky-200/50 pt-8">
                      <ScreenshotCarousel items={botSlides} plain narrow />
                    </div>
                  ) : null}
                </div>
              </article>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="scroll-mt-20 py-14 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mx-auto max-w-2xl text-left md:text-center">
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Частые вопросы</h2>
                <p className="mt-3 text-violet-800/80">
                  Нет нужного — напишите в Telegram, отвечу честно и по делу.
                </p>
              </div>
              <div className="mt-10 divide-y divide-fuchsia-100/70 rounded-2xl border border-fuchsia-200/40 bg-white/80 shadow-sm backdrop-blur">
                {faq.map((item) => (
                  <details key={item.q} className="group px-6 py-5 first:rounded-t-2xl last:rounded-b-2xl">
                    <summary className="cursor-pointer list-none text-base font-semibold text-violet-950 marker:content-none [&::-webkit-details-marker]:hidden">
                      <span className="flex items-center justify-between gap-4">
                        {item.q}
                        <span className="shrink-0 text-fuchsia-400 transition group-open:rotate-180">▼</span>
                      </span>
                    </summary>
                    <p className="mt-3 text-justify text-sm leading-relaxed text-violet-800/80">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* Contact */}
          <section
            id="contact"
            className="scroll-mt-20 border-t border-fuchsia-200/40 bg-gradient-to-b from-fuchsia-100/65 via-violet-50/70 to-cyan-50/75 py-14 md:py-20"
          >
            <div className="mx-auto max-w-6xl px-6 text-left md:text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Готовы начать?</h2>
              <p className="mx-auto mt-4 max-w-xl text-violet-800/80">
                Напишите пару слов о задаче — отвечу с конкретными вариантами сроков и формата. Без звонков и лишних шагов.
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-400 px-8 text-sm font-semibold text-white shadow-md shadow-fuchsia-200/50 transition hover:from-fuchsia-500 hover:to-violet-500"
                >
                  Написать в Telegram
                </a>
                {mailtoHref ? (
                  <a
                    href={mailtoHref}
                    className="inline-flex h-12 items-center justify-center rounded-full border border-fuchsia-300/50 bg-white/80 px-8 text-sm font-semibold text-violet-900 shadow-sm backdrop-blur transition hover:bg-white"
                  >
                    Написать на почту
                  </a>
                ) : null}
                {showPhone ? (
                  <a
                    href={`tel:${phoneTel}`}
                    className="inline-flex h-12 items-center justify-center rounded-full border border-fuchsia-300/50 bg-white/80 px-8 text-sm font-semibold text-violet-900 shadow-sm backdrop-blur transition hover:bg-white"
                  >
                    {phoneText}
                  </a>
                ) : null}
              </div>
              <p className="mt-8 text-sm text-violet-800/60">
                Telegram:{" "}
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-fuchsia-600 underline-offset-4 hover:text-fuchsia-700 hover:underline"
                >
                  {TELEGRAM_HANDLE}
                </a>
                {!mailtoHref && (
                  <span className="ml-2 text-violet-800/50">· почта по запросу</span>
                )}
              </p>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
