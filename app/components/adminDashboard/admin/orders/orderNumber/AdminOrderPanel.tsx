import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

/* A plain section of the record page: a Night Ink rule, its heading, and the content under it. */
export default function AdminOrderPanel({
  id,
  title,
  meta,
  className,
  children,
}: {
  /** The id of the title, which names the panel. */
  id: string;
  title: ReactNode;
  /** A count or date that sits outside the heading's accessible name. */
  meta?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "flex min-w-0 flex-col gap-4 border-t-2 border-night-ink pt-4 text-night-ink",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 id={id} className="text-[1.15rem] leading-tight font-bold">{title}</h2>
        {meta && <p className="tnum ms-auto text-sm text-dusk-ink">{meta}</p>}
      </div>
      {children}
    </section>
  );
}
