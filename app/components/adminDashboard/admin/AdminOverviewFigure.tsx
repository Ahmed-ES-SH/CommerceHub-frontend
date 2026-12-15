import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Money from "@/app/components/global/Money";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type Props = {
  locale: Locale;
  title: string;
  icon: LucideIcon;
  cents: number;
  className?: string;
  /** The size of the amount: it has to fit the panel in Arabic too, where it is longer. */
  amountClassName: string;
  /** What the amount counts. */
  children: ReactNode;
};

/* One large amount in a white panel. */
export default function AdminOverviewFigure({
  locale,
  title,
  icon: Icon,
  cents,
  className,
  amountClassName,
  children,
}: Props) {
  return (
    <section
      className={cn(
        "flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 text-night-ink max-sm:p-4",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold">{title}</h2>
        <Icon className="size-8 flex-none" aria-hidden="true" focusable="false" />
      </div>
      <p className={cn("tnum font-heading leading-none font-extrabold", amountClassName)}>
        <Money cents={cents} locale={locale} />
      </p>
      <div className="flex flex-col gap-0.5 text-[0.94rem] text-dusk-ink">{children}</div>
    </section>
  );
}
