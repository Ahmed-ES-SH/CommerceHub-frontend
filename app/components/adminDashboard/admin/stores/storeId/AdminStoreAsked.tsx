import AdminStoreChange from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreChange";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreHistory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The newest rejection, as plain text beside what the store says now. */
export default function AdminStoreAsked({
  locale,
  rejection,
}: {
  locale: Locale;
  rejection: AdminStoreHistory;
}) {
  const t = useTranslation("adminStores.details.asked");

  return (
    <AdminStorePanel id="store-asked-title" title={t.title} className="order-1 lg:order-none">
      <blockquote
        dir="auto"
        className="text-[1rem] leading-snug whitespace-pre-line wrap-anywhere text-night-ink"
      >
        {rejection.reason}
      </blockquote>
      <p className="text-[0.88rem] text-dusk-ink">
        <AdminStoreChange locale={locale} template={t.by} change={rejection} />
      </p>
    </AdminStorePanel>
  );
}
