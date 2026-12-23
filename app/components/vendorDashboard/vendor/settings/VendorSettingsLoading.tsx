import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  While the settings load, the shape of the page is already there, so it
  does not jump when the fields arrive. No value is shown until it is known.
*/
export default function VendorSettingsLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "storeSettings");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-12 w-56 rounded-xl`} />
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className={`${block} h-[520px] lg:col-span-2`} />
        <div className={`${block} h-56`} />
      </div>
      <div className={`${block} h-64`} />
      <div className={`${block} h-14`} />
      <div className={`${block} h-32`} />
    </div>
  );
}
