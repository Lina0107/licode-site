import Link from "next/link";
import { getVisulitLiveHref, isVisulitLiveExternal } from "@/lib/site";

type VisulitLiveLinkProps = {
  className?: string;
  children?: React.ReactNode;
};

/** Ссылка на продакшн Visulit или на внутреннее превью, если URL не задан в site.ts */
export function VisulitLiveLink({ className, children }: VisulitLiveLinkProps) {
  const href = getVisulitLiveHref();
  const external = isVisulitLiveExternal();
  const label = children ?? (external ? "Открыть visulit.com" : "Превью VisuLit в проекте");

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}
