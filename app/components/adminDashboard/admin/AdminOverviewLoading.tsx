import AdminOverviewLayout from "@/app/components/adminDashboard/admin/AdminOverviewLayout";
import AdminOverviewPartLoading from "@/app/components/adminDashboard/admin/AdminOverviewPartLoading";
import type { Locale } from "@/app/lib/global/locales";

/* The whole page while the admin is checked: the title, and the shape of every part. */
export default function AdminOverviewLoading({ locale }: { locale: Locale }) {
  return (
    <AdminOverviewLayout
      locale={locale}
      parts={{
        waiting: <AdminOverviewPartLoading locale={locale} part="waiting" />,
        alerts: <AdminOverviewPartLoading locale={locale} part="alerts" />,
        sales: <AdminOverviewPartLoading locale={locale} part="sales" />,
        topStores: <AdminOverviewPartLoading locale={locale} part="topStores" />,
      }}
    />
  );
}
