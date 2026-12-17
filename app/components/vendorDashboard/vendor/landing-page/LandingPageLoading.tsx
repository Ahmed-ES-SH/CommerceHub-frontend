import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  While the draft loads, the shape of the builder is already there, so the
  page does not jump when the sections arrive: three panes from 1440px, two
  from 1280px, and one below that.
*/
export default function LandingPageLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "landingPage");
  const block = "rounded-2xl bg-pavement-deep motion-safe:animate-pulse";

  return (
    <div className="flex flex-1 flex-col gap-4 xl:min-h-0" role="status" aria-busy="true">
      <span className="sr-only">{t.loading}</span>
      <div className={`${block} h-12 w-56 rounded-xl`} />
      <div className={`${block} h-16 max-xl:hidden`} />
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 xl:grid-cols-[22rem_minmax(0,1fr)] min-[90rem]:grid-cols-[19rem_20rem_minmax(0,1fr)]">
        <div className={`${block} h-96 xl:h-auto xl:min-h-[28rem]`} />
        <div className={`${block} h-64 max-[90rem]:hidden xl:min-h-[28rem]`} />
        <div className={`${block} h-[70dvh] max-xl:hidden xl:min-h-[28rem]`} />
      </div>
    </div>
  );
}
