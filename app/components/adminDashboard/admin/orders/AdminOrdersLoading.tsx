import AdminOrdersHeading from "@/app/components/adminDashboard/admin/orders/AdminOrdersHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

/* The title and the shapes of the panels, so the page does not jump when the orders arrive. */
export default function AdminOrdersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "adminOrders");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <AdminOrdersHeading locale={locale} />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className={`${block} h-72`} />
        <div className={`${block} h-72`} />
      </div>
      <div className={`${block} h-96`} />
    </div>
  );
}
