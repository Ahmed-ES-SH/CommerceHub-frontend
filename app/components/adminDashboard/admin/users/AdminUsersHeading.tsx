import AdminUsersDemoNote from "@/app/components/adminDashboard/admin/users/AdminUsersDemoNote";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

export default function AdminUsersHeading({ locale, scenario = "normal" }: { locale: Locale; scenario?: string }) {
  const t = getTranslations(locale, "users");

  return (
    <div className="flex flex-col gap-1.5">
      <h1 className="text-display text-night-ink">{t.title}</h1>
      <p className="text-[0.98rem] text-dusk-ink">{t.subtitle}</p>
      <AdminUsersDemoNote locale={locale} scenario={scenario} />
    </div>
  );
}
