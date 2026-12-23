import AdminStoreActor from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreActor";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import LocalTime from "@/app/components/global/LocalTime";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Every saved status change, newest first, as a compact timeline with plain-text reasons. */
export default function AdminStoreHistoryPanel({
  locale,
  store,
}: {
  locale: Locale;
  store: AdminStoreDetails;
}) {
  const t = useTranslation("adminStores.details.history");

  return (
    <AdminStorePanel id="store-history-title" title={t.title} className="order-6 lg:order-none">
      <ol className="flex flex-col gap-4 border-s-2 border-kerb-line ps-4">
        {store.status === "pending" && (
          <li>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <p className="text-[0.95rem] font-bold text-night-ink">{t.waiting}</p>
              <span className="text-[0.82rem] text-dusk-ink">{t.now}</span>
            </div>
          </li>
        )}
        {store.status_history.map((entry) => (
          <li key={entry.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <p className="text-[0.95rem] font-bold text-night-ink">{t[entry.action]}</p>
              <LocalTime
                iso={entry.at}
                locale={locale}
                kind="dateTime"
                className="whitespace-nowrap text-[0.82rem] text-dusk-ink"
              />
            </div>
            <p className="text-[0.84rem] text-dusk-ink">
              <AdminStoreActor actor={entry.actor} />
            </p>
            {entry.reason && (
              <p dir="auto" className="mt-1 text-[0.9rem] leading-snug whitespace-pre-line wrap-anywhere text-night-ink">
                {entry.reason}
              </p>
            )}
          </li>
        ))}
      </ol>
    </AdminStorePanel>
  );
}
