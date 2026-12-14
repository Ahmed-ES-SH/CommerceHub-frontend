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

/**
 * light: white cards on a white panel (the vendor dashboard).
 * night: white text on Night Ink, one outlined 44px circle per event.
 */
type OrderTimelineTone = "light" | "night";

type Props = { label: string; locale: Locale; entries: OrderTimelineEntry[]; tone?: OrderTimelineTone };

export default function OrderTimeline({ label, locale, entries, tone = "light" }: Props) {
  if (tone === "night") {
    return (
      <ol aria-label={label} className="flex flex-col gap-5">
        {entries.map((entry) => (
          <li key={entry.id} className="flex items-start gap-4">
            {entry.icon && (
              <span
                aria-hidden="true"
                className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-canvas-white text-canvas-white"
              >
                {entry.icon}
              </span>
            )}
            <div className="min-w-0">
              <p className="font-bold text-canvas-white">{entry.title}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-sm text-ink-haze">
                <span>{entry.by}</span>
                <span aria-hidden="true">·</span>
                <LocalTime iso={entry.at} locale={locale} kind="dateTime" />
              </p>
              {entry.reason && <p className="mt-2 text-ink-haze">{entry.reason}</p>}
            </div>
          </li>
        ))}
      </ol>
    );
  }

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
