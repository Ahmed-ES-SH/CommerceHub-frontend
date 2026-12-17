import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  While the products load, the shape of the page is already there, so it
  does not jump when the rows arrive (the same pulse as the Overview).
*/
export default function VendorProductsLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorProducts");
  const block = "rounded-xl bg-pavement-deep motion-safe:animate-pulse";
  const line = "rounded bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className={`${block} h-12 w-56 max-w-full`} />
          <div className={`${block} h-5 w-72 max-w-full`} />
        </div>
        <div className={`${block} h-11 w-32 rounded-full`} />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2.5 pb-4">
          <div className={`${block} h-10 w-96 max-w-full rounded-full`} />
          <div className={`${block} h-11 w-full md:max-w-72 md:flex-1 rounded-full`} />
          <div className={`${line} h-4 w-36 max-md:w-28 max-md:ms-auto`} />
        </div>
        <div className="flex flex-col border-t-2 border-night-ink">
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b border-kerb-line py-2"
            >
              <div className={`${block} size-14 shrink-0 rounded-lg`} />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className={`${line} h-4 w-44 max-w-full`} />
                <div className={`${line} h-3.5 w-28 max-w-full`} />
              </div>
              <div className={`${line} h-4 w-14 shrink-0`} />
              <div className={`${line} h-4 w-20 shrink-0`} />
              <div className={`${block} h-7 w-20 shrink-0 rounded-full`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
