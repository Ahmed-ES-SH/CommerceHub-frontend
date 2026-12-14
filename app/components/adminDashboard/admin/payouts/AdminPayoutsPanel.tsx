import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

/* One titled white panel. The room inside it decides how its content is laid out. */
export default function AdminPayoutsPanel({
  id,
  title,
  aside,
  className,
  children,
}: {
  id: string;
  title: string;
  /** Sits beside the title, for example the list's filter. */
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2
          id={id}
          className="font-heading text-[1.35rem] leading-tight font-extrabold text-night-ink [font-stretch:120%]"
        >
          {title}
        </h2>
        {aside}
      </div>
      <div className="@container">{children}</div>
    </section>
  );
}
