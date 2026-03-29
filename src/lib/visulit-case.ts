/**
 * Скриншоты VisuLit — файлы в public/portfolio/visulit-*.png
 */
export type VisulitSlide = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const visulitScreenshots: readonly VisulitSlide[] = [
  {
    src: "/portfolio/visulit-hero.png",
    alt: "VisuLit — главная страница продукта",
    caption: "Главная visulit.com: персонажи из книг, цитаты из текста, промпты для портретов.",
    width: 1280,
    height: 560,
  },
  {
    src: "/portfolio/visulit-books.png",
    alt: "VisuLit — поиск книги и подготовка каста",
    caption: "Выбор книги из списка, подготовка каста и добавление персонажа вручную.",
    width: 1280,
    height: 720,
  },
  {
    src: "/portfolio/visulit-prompt.png",
    alt: "VisuLit — конструктор промпта",
    caption: "Свой персонаж: форма полей и генерация промпта в стиле VisuLit.",
    width: 1280,
    height: 720,
  },
];
