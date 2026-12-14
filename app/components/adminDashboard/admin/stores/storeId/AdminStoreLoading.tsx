import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

/* While the store loads, the shape of the page is already there, so it does not jump. */
export default function AdminStoreLoading({ locale }: { locale?: Locale }) {
  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      {locale && <span className="sr-only">{getTranslations(locale, "adminStores").details.loading}</span>}
      <div className={`${block} h-20 max-w-md`} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className={`${block} h-96 lg:col-span-2`} />
        <div className={`${block} h-96`} />
      </div>
      <div className={`${block} h-64`} />
    </div>
  );
}
