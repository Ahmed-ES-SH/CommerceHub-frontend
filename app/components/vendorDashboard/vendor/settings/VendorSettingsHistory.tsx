"use client";

import { useState } from "react";
import LocalTime from "@/app/components/global/LocalTime";
import PillButton from "@/app/components/global/PillButton";
import StatusBadge from "@/app/components/global/StatusBadge";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ApiStoreHistoryEntry } from "@/app/lib/dashboard/vendorStoreSchemas";

/** How many changes show before the seller asks for the rest. */
const LATEST = 3;

/*
  How the store's status changed, newest first, as the API sends it. A reason
  is the admin's own words, which can be in either script.
*/
export default function VendorSettingsHistory({ history }: { history: ApiStoreHistoryEntry[] }) {
  const t = useTranslation("storeSettings.history");
  const status = useTranslation("storeSettings.status");
  const locale = useLocale();
  const [showAll, setShowAll] = useState(false);

  if (history.length === 0) return null;

  return (
    <section
      aria-labelledby="settings-history-heading"
      className="flex flex-col items-start gap-3 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-5"
    >
      <h2 id="settings-history-heading" className="font-heading text-[1.4rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.title}
      </h2>
      <ol id="settings-history-list" className="m-0 flex w-full list-none flex-col divide-y divide-kerb-line p-0">
        {history.slice(0, showAll ? history.length : LATEST).map((entry, index) => (
          // Counted from the oldest, so a new change doesn't move the others' keys.
          <li key={history.length - index} className="flex min-w-0 flex-col gap-1.5 py-3 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <StatusBadge kind="store" status={entry.to} />
              {entry.at && <LocalTime iso={entry.at} locale={locale} kind="dateTime" className="text-sm text-dusk-ink" />}
            </div>
            {entry.reason && (
              <p className="m-0 text-[0.95rem]">
                <span className="font-semibold text-dusk-ink">{status.reasonLabel}: </span>
                <bdi className="wrap-anywhere whitespace-pre-line">{entry.reason}</bdi>
              </p>
            )}
          </li>
        ))}
      </ol>
      {history.length > LATEST && (
        <PillButton
          variant="lineSmall"
          aria-expanded={showAll}
          aria-controls="settings-history-list"
          onClick={() => setShowAll((shown) => !shown)}
          className="min-h-11"
        >
          {showAll ? t.showLess : formatMessage(t.showAll, { count: formatNumber(history.length, locale) })}
        </PillButton>
      )}
    </section>
  );
}
