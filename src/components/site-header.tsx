import Link from "next/link";
import { SITE_NAME } from "@/lib/brand";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-fuchsia-200/50 bg-white/50 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="#top"
          className="text-base font-bold tracking-tight text-violet-900 transition hover:text-fuchsia-600"
        >
          {SITE_NAME}
        </Link>
        <a
          href="#contact"
          className="inline-flex h-9 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-400 px-5 text-sm font-semibold text-white shadow-md shadow-fuchsia-200/50 transition hover:from-fuchsia-500 hover:to-violet-500"
        >
          Связаться
        </a>
      </div>
    </header>
  );
}
