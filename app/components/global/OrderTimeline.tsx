import type { ReactNode } from "react";
import LocalTime from "@/app/components/global/LocalTime";
import type { Locale } from "@/app/lib/global/locales";

export type OrderTimelineEntry = {
  id: string;
  title: ReactNode;
  icon?: ReactNode;
  by: ReactNode;
  reason: ReactNode | null;
  at: string;
};

type Props = { label: string; locale: Locale; entries: OrderTimelineEntry[] };

export default function OrderTimeline({ label, locale, entries }: Props) {
  return (
    <ol aria-label={label} className="space-y-3">
      {entries.map((entry) => (
        <li key={entry.id} className="rounded-xl border border-kerb-line p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <div className="flex items-center gap-2">
              {entry.icon && <span aria-hidden="true">{entry.icon}</span>}
              <p className="font-semibold">{entry.title}</p>
            </div>
            <LocalTime iso={entry.at} locale={locale} kind="dateTime" />
          </div>
          <p className="mt-1 text-sm text-dusk-ink">{entry.by}</p>
          {entry.reason && <p className="mt-2 text-dusk-ink">{entry.reason}</p>}
        </li>
      ))}
    </ol>
  );
}
