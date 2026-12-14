import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

/* A white panel of the page with its title. */
export default function AdminOrderPanel({
  id,
  title,
  className,
  children,
}: {
  /** The id of the title, which names the panel. */
  id: string;
  title: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 text-night-ink max-sm:p-4",
        className,
      )}
    >
      <h2 id={id} className="text-headline">{title}</h2>
      {children}
    </section>
  );
}
