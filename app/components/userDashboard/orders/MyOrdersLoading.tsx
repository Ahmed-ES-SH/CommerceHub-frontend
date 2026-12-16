import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The static shell while the orders load: the compact awning, the filter row
  and four windows, so the real page does not jump when it arrives.
*/
export default function MyOrdersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "myOrders");

  return (
    <main id="main" className="flex-1">
      <div role="status" aria-busy="true">
        <div className="awning-compact h-[155px] lg:h-[113px] after:hidden" />
        <div className="site-wrap pt-12 pb-12">
          <span className="sr-only">{t.loading}</span>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="h-11 w-full rounded-full bg-pavement-deep motion-safe:animate-pulse lg:w-96" />
              <div className="h-11 w-full rounded-full bg-pavement-deep motion-safe:animate-pulse lg:max-w-80" />
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {[0, 1, 2, 3].map((key) => (
                <div
                  key={key}
                  className="h-[230px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse lg:h-[195px]"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
