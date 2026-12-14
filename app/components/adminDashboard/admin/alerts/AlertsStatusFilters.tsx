import Link from "next/link";
import { alertsHref } from "@/app/helpers/dashboard/adminAlertHref";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type Props = {
  locale: Locale;
  scenario: string;
  state: "open" | "resolved";
  openCount: number;
  resolvedCount: number;
};

/* Open or resolved, as links, with how many alerts each holds. */
export default function AlertsStatusFilters({ locale, scenario, state, openCount, resolvedCount }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const choices = [
    { id: "open", label: t.open, count: openCount },
    { id: "resolved", label: t.resolved, count: resolvedCount },
  ] as const;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <nav aria-label={t.statusFilter}>
        <ul className="flex gap-2.5">
          {choices.map((choice) => (
            <li key={choice.id}>
              <Link
                href={alertsHref(locale, { state: choice.id }, scenario)}
                aria-current={choice.id === state ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] px-4 text-[0.92rem] font-semibold",
                  choice.id === state
                    ? "border-night-ink bg-night-ink text-canvas-white"
                    : "border-kerb-line text-night-ink hover:border-night-ink",
                )}
              >
                {choice.label}
                <span className="tnum">{formatNumber(choice.count, locale)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-[0.9rem] font-semibold text-dusk-ink">{t.newestFirst}</p>
    </div>
  );
}
