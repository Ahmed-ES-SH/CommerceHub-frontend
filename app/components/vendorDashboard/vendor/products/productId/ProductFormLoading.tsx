import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  While the product loads, the shape of the page is already there, so it does
  not jump when the fields arrive.
*/
export default function ProductFormLoading({ locale }: { locale?: Locale }) {
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      {locale && <span className="sr-only">{getTranslations(locale, "productForm").loading}</span>}
      <div className={`${block} h-12 w-56 rounded-xl`} />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="flex flex-col gap-6">
          <div className={`${block} h-96`} />
          <div className={`${block} h-40`} />
        </div>
        <div className={`${block} h-96`} />
      </div>
    </div>
  );
}
