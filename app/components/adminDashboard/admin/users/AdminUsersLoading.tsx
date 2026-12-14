import AdminUsersHeading from "@/app/components/adminDashboard/admin/users/AdminUsersHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

/* Shapes matching the counts panel, store-owners panel, and directory table. */
export default function AdminUsersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "users");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <AdminUsersHeading locale={locale} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className={`${block} h-80 lg:col-span-1`} />
        <div className={`${block} h-80 lg:col-span-2`} />
      </div>
      <div className={`${block} h-96`} />
    </div>
  );
}
