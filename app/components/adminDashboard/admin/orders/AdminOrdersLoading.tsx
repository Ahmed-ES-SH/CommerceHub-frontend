import AdminOrdersHeading from "@/app/components/adminDashboard/admin/orders/AdminOrdersHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-[14px] bg-pavement-deep motion-safe:animate-pulse";

export default function AdminOrdersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "adminOrders");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <AdminOrdersHeading locale={locale} />
      <div className={`${block} h-[88px]`} />
      <div className={`${block} h-96`} />
    </div>
  );
}
