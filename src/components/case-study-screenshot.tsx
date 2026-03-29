"use client";

import Image from "next/image";
import { GlowCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";

export type CaseStudyScreenshotProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  glowColor?: "blue" | "purple" | "green" | "red" | "orange";
  captionClassName?: string;
  /** Узкая колонка как у скрина телефона (центрирование) */
  narrow?: boolean;
};

export function CaseStudyScreenshot({
  src,
  alt,
  width,
  height,
  caption,
  glowColor = "purple",
  captionClassName,
  narrow = false,
}: CaseStudyScreenshotProps) {
  return (
    <figure className={cn("space-y-3", narrow && "mx-auto max-w-[390px]")}>
      <GlowCard
        glowColor={glowColor}
        customSize
        className={cn(
          "w-full",
          narrow && "max-w-[390px]",
          "[--bg-spot-opacity:0.16] [--border-spot-opacity:0.5] [--border-light-opacity:0.85] [--lightness:76] [--saturation:82]",
        )}
      >
        <div className="overflow-hidden rounded-xl border border-white/60 bg-white/50 shadow-inner shadow-white/40">
          <Image src={src} alt={alt} width={width} height={height} className="h-auto w-full" unoptimized />
        </div>
      </GlowCard>
      <figcaption
        className={cn(
          "text-sm text-violet-800/85",
          narrow ? "text-center sm:text-left" : "text-left",
          captionClassName,
        )}
      >
        {caption}
      </figcaption>
    </figure>
  );
}
