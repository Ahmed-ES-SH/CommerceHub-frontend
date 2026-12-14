import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  While the products load, the shape of the page is already there, so it
  does not jump when the rows arrive (the same pulse as the Overview).
*/
export default function VendorProductsLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorProducts");
  const block = "rounded-xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-12 w-56`} />
      <div className={`${block} h-11 max-w-xl`} />
      <div className={`${block} h-80`} />
    </div>
  );
}
