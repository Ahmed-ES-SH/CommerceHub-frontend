import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const block = "rounded-[14px] bg-pavement-deep motion-safe:animate-pulse";

/* While the store loads, the shape of the page is already there, so it does not jump. */
export default function AdminStoreLoading({ locale }: { locale?: Locale }) {
  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      {locale && <span className="sr-only">{getTranslations(locale, "adminStores").details.loading}</span>}
      <div className={`${block} h-16 max-w-md`} />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <div className={`${block} h-[420px]`} />
          <div className={`${block} h-56`} />
        </div>
        <div className="flex flex-col gap-6">
          <div className={`${block} h-64`} />
          <div className={`${block} h-48`} />
          <div className={`${block} h-64`} />
        </div>
      </div>
    </div>
  );
}
