import AdminUsersHeading from "@/app/components/adminDashboard/admin/users/AdminUsersHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

/* The title and the shape of the directory list. */
export default function AdminUsersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "users");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <AdminUsersHeading locale={locale} />
      <div className={`${block} h-[34rem]`} />
    </div>
  );
}
