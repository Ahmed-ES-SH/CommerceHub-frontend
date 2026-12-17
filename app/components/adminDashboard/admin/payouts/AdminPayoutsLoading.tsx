import AdminPayoutsHeading from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-[14px] bg-pavement-deep motion-safe:animate-pulse";

/* The title, the strip and the shapes of the page. No amount shows before the real ones arrive. */
export default function AdminPayoutsLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "payouts");

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <AdminPayoutsHeading locale={locale} />
      <div className={`${block} h-20`} />
      <div className={`${block} h-64 rounded-2xl`} />
      <div className={`${block} h-80 rounded-2xl`} />
      <div className={`${block} h-72 rounded-2xl`} />
    </div>
  );
}
