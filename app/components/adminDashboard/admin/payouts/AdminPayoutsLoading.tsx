import AdminPayoutsHeading from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

/* The title, the strip and the shapes of the panels. No amount shows before the real ones arrive. */
export default function AdminPayoutsLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "payouts");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <AdminPayoutsHeading locale={locale} />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className={`${block} h-96 xl:col-span-2`} />
        <div className={`${block} h-72 xl:h-96`} />
      </div>
      <div className={`${block} h-96`} />
      <div className={`${block} h-72`} />
    </div>
  );
}
