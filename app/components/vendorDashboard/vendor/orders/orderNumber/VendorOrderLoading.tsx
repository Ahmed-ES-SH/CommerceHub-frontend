import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* While the order loads, the shape of the page is already there, so it does not jump. */
export default function VendorOrderLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorOrders");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-16 w-72`} />
      <div className={`${block} h-48`} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className={`${block} h-64 lg:col-span-2`} />
        <div className={`${block} h-64`} />
      </div>
    </div>
  );
}
