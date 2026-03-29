"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { GlowCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";

export type CarouselSlide = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

type ScreenshotCarouselProps = {
  items: readonly CarouselSlide[];
  glowColor?: "blue" | "purple" | "green" | "red" | "orange";
  /** Узкая ширина под мобильные скрины */
  narrow?: boolean;
  /** Без тяжёлого glow — меньше нагрузка на GPU */
  plain?: boolean;
  className?: string;
};

export function ScreenshotCarousel({
  items,
  glowColor = "purple",
  narrow = false,
  plain = false,
  className,
}: ScreenshotCarouselProps) {
  const [index, setIndex] = useState(0);
  const n = items.length;
  const prev = useCallback(() => setIndex((i) => (i - 1 + n) % n), [n]);
  const next = useCallback(() => setIndex((i) => (i + 1) % n), [n]);
  const active = items[index];
  const multi = n > 1;

  if (n === 0) return null;

  const sizes = narrow ? "(max-width: 768px) 100vw, 400px" : "(max-width: 1280px) 100vw, 1200px";

  const image = (
    <Image
      key={active.src}
      src={active.src}
      alt={active.alt}
      width={active.width}
      height={active.height}
      className="h-auto w-full"
      sizes={sizes}
      unoptimized
      priority={false}
      decoding="async"
    />
  );

  return (
    <div className={cn("space-y-4", className)}>
      {plain ? (
        <div
          className={cn(
            "w-full overflow-hidden rounded-xl border border-fuchsia-200/55 bg-white shadow-sm",
            narrow && "mx-auto max-w-[390px]",
          )}
        >
          {image}
        </div>
      ) : (
        <GlowCard
          glowColor={glowColor}
          customSize
          className={cn(
            "w-full",
            narrow && "mx-auto max-w-[390px]",
            "[--bg-spot-opacity:0.16] [--border-spot-opacity:0.5] [--border-light-opacity:0.85] [--lightness:76] [--saturation:82]",
          )}
        >
          <div className="overflow-hidden rounded-xl border border-white/60 bg-white/50 shadow-inner shadow-white/40">
            {image}
          </div>
        </GlowCard>
      )}

      <p
        className={cn(
          "text-sm leading-relaxed text-violet-800/88",
          multi ? "min-h-[2.75rem]" : "min-h-0",
          narrow ? "text-center sm:text-left" : "text-left",
        )}
      >
        {active.caption}
      </p>

      {multi ? (
        <>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-fuchsia-200/60 bg-white/80 text-lg font-medium text-violet-800 shadow-sm transition hover:bg-fuchsia-50/90"
                aria-label="Предыдущий скриншот"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={next}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-fuchsia-200/60 bg-white/80 text-lg font-medium text-violet-800 shadow-sm transition hover:bg-fuchsia-50/90"
                aria-label="Следующий скриншот"
              >
                ›
              </button>
            </div>
            <span className="text-xs font-medium text-violet-600">
              {index + 1} / {n}
            </span>
          </div>

          <div className="flex justify-center gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Скриншот ${idx + 1}`}
                aria-current={idx === index ? "true" : undefined}
                onClick={() => setIndex(idx)}
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  idx === index ? "w-6 bg-fuchsia-500" : "w-2.5 bg-fuchsia-200 hover:bg-fuchsia-300",
                )}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
