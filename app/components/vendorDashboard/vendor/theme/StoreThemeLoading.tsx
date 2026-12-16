import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/** The shape of the page while the saved look loads, so nothing jumps when it arrives. */
export default function StoreThemeLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "storeTheme");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-10 w-80 max-w-full`} />
      <div className="flex flex-col gap-6 xl:grid xl:grid-cols-[460px_minmax(0,1fr)]">
        <div className={`${block} h-40 md:h-[640px] xl:col-start-2 xl:row-start-1`} />
        <div className="flex flex-col gap-6 xl:col-start-1 xl:row-start-1">
          <div className={`${block} h-64`} />
          <div className={`${block} h-72`} />
        </div>
      </div>
      <div className={`${block} h-56`} />
    </div>
  );
}
