import AdminUsersDemoNote from "@/app/components/adminDashboard/admin/users/AdminUsersDemoNote";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

export default function AdminUsersHeading({ locale, scenario = "normal" }: { locale: Locale; scenario?: string }) {
  const t = getTranslations(locale, "users");

  return (
    <div className="flex flex-col gap-1.5">
      <DashboardPageHeading title={t.title} description={t.subtitle} />
      <AdminUsersDemoNote locale={locale} scenario={scenario} />
    </div>
  );
}
