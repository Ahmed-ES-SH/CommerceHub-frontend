import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

export type SectionHeadProps = {
  id: string;
  title: ReactNode;
  /** h1 on a page whose first section this is (/stores); h2 inside a longer page. */
  level?: 1 | 2;
  lede?: ReactNode;
  link?: { href: string; label: string };
  /** A button after the link, e.g. "Clear search". */
  action?: ReactNode;
  /**
   * Home page sections: open on the 2px rail, which draws across as the row
   * scrolls into view while the heading hangs down from it (app/styles/scroll.css).
   */
  rail?: boolean;
};

/*
  A section's heading row (DESIGN.md, Layout): the headline and a one-line
  Dusk Ink description at the start, an optional cobalt link and button at the end,
  24px above the content (20px below 560px).
*/
export default function SectionHead({ id, title, level = 2, lede, link, action, rail }: SectionHeadProps) {
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <div className={cn("mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 max-sm:mb-5", rail && "scroll-rail")}>
      <div className="min-w-0">
        <Heading id={id} className={cn("text-headline max-w-[18ch] wrap-anywhere", rail && "scroll-hang")}>
          {title}
        </Heading>
        {lede && <p className="mt-2 max-w-[54ch] text-dusk-ink">{lede}</p>}
      </div>
      {(link || action) && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {link && (
            <Link href={link.href} className="inline-flex items-center font-bold text-awning-cobalt underline underline-offset-4 pointer-coarse:min-h-11">
              {link.label}
            </Link>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
