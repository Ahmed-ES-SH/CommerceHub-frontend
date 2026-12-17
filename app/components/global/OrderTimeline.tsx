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
 * night: white text on Night Ink, one outlined 32px circle per event.
 */
type OrderTimelineTone = "light" | "night";

type Props = { label: string; locale: Locale; entries: OrderTimelineEntry[]; tone?: OrderTimelineTone };

export default function OrderTimeline({ label, locale, entries, tone = "light" }: Props) {
  if (tone === "night") {
    return (
      <ol aria-label={label} className="flex flex-col gap-4">
        {entries.map((entry) => (
          <li key={entry.id} className="flex items-start gap-4">
            {entry.icon && (
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-canvas-white text-canvas-white"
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
    <ol aria-label={label} className="flex flex-col gap-4 border-s-2 border-kerb-line ps-4">
      {entries.map((entry) => (
        <li key={entry.id}>
          <div className="flex items-center gap-2">
            {entry.icon && <span aria-hidden="true" className="shrink-0 text-dusk-ink">{entry.icon}</span>}
            <p className="font-semibold text-night-ink">{entry.title}</p>
          </div>
          <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-sm text-dusk-ink">
            <LocalTime iso={entry.at} locale={locale} kind="dateTime" />
            <span aria-hidden="true">·</span>
            <span>{entry.by}</span>
          </p>
          {entry.reason && <p className="mt-2 text-dusk-ink">{entry.reason}</p>}
        </li>
      ))}
    </ol>
  );
}
