import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  While the balance loads, the shape of the page is already there, so it does
  not jump when the figures arrive (the same pulse as the Overview). No
  figure is shown until it is known.
*/
export default function VendorBalanceLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorBalance");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-12 w-56 rounded-xl`} />
      <div className={`${block} h-32`} />
      <div className={`${block} h-24`} />
      <div className={`${block} h-40`} />
      <div className={`${block} h-80`} />
    </div>
  );
}
