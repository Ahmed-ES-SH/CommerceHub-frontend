import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The static shell while the account loads: the awning's stripes and room
  for the first panels, so the real page does not jump when it arrives.
*/
export default function AccountLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "account");

  return (
    <main id="main" className="flex-1">
      <div role="status" aria-busy="true">
        <div className="awning-compact h-[155px] lg:h-[113px] after:hidden" />
        <div className="site-wrap pt-12 pb-12">
          <span className="sr-only">{t.loading}</span>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
            <div className="h-[420px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse lg:col-span-2" />
            <div className="h-[360px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse" />
          </div>
        </div>
      </div>
    </main>
  );
}
