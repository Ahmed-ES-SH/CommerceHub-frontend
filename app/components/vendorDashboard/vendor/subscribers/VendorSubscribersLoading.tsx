import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The shape of the page with grey blocks. The number stays empty, never 0 (build notes 21). */
export default function VendorSubscribersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "subscribers");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-12 w-56`} />
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex min-w-0 flex-col gap-6 xl:col-start-1 xl:row-start-1">
          <div className={`${block} h-96`} />
          <div className={`${block} h-40`} />
        </div>
        <div className="flex min-w-0 flex-col gap-6 xl:col-start-2 xl:row-start-1">
          <div className={`${block} h-24`} />
          <div className={`${block} h-72`} />
        </div>
      </div>
    </div>
  );
}
