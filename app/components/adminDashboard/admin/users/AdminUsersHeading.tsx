import AdminUsersDemoNote from "@/app/components/adminDashboard/admin/users/AdminUsersDemoNote";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

export default function AdminUsersHeading({
  locale,
  hidesPeople = false,
}: {
  locale: Locale;
  /** What the answer says, so the note shows only when people really are hidden. */
  hidesPeople?: boolean;
}) {
  const t = getTranslations(locale, "users");

  return (
    <div className="flex flex-col gap-1.5">
      <DashboardPageHeading title={t.title} description={t.subtitle} />
      {hidesPeople && <AdminUsersDemoNote locale={locale} />}
    </div>
  );
}
