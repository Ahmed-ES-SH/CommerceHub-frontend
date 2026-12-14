import { adminAlertIcons } from "@/app/helpers/dashboard/adminAlertIcons";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const KINDS: readonly AdminAlert["type"][] = [
  "refund_failed",
  "auto_refund_order_not_payable",
  "auto_refund_amount_mismatch",
  "webhook_processing_failed",
];

type Props = {
  locale: Locale;
  openCount: number;
  counts: Record<AdminAlert["type"], number>;
  /** Without a "Most urgent" panel this one fills the row, with its four rows as columns. */
  wide: boolean;
};

/* How many alerts are open, and how many of each kind. */
export default function AlertsOpenPanel({ locale, openCount, counts, wide }: Props) {
  const t = useTranslation("adminFrame.alertsPage");

  return (
    <section
      aria-labelledby="alerts-open-title"
      className={cn(
        "flex flex-col justify-between gap-5 rounded-2xl bg-awning-mist p-6 text-night-ink max-sm:p-4",
        wide ? "lg:col-span-3" : "lg:col-span-1",
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="alerts-open-title" className="text-headline">{t.openAlerts}</h2>
        <p className="tnum font-heading text-[3rem] leading-none font-extrabold">{formatNumber(openCount, locale)}</p>
      </div>
      <ul className={cn("grid gap-x-6 divide-y divide-night-ink/15", wide && "lg:grid-cols-4 lg:divide-y-0")}>
        {KINDS.map((type) => {
          const Icon = adminAlertIcons[type];
          return (
            <li
              key={type}
              className={cn("flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0", wide && "lg:py-0")}
            >
              <span className="inline-flex items-center gap-2.5 text-[0.95rem] font-semibold">
                <Icon className="size-5 flex-none" aria-hidden="true" focusable="false" />
                {t.titles[type]}
              </span>
              <span className="tnum text-[1.05rem] font-bold">{formatNumber(counts[type], locale)}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
