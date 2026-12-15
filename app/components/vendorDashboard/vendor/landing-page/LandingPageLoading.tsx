import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  While the draft loads, the shape of the builder is already there, so the
  page does not jump when the sections arrive.
*/
export default function LandingPageLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "landingPage");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-12 w-56 rounded-xl`} />
      <div className={`${block} h-24 max-xl:hidden`} />
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[440px_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <div className={`${block} h-96`} />
          <div className={`${block} h-48`} />
        </div>
        <div className={`${block} h-[70dvh]`} />
      </div>
    </div>
  );
}
