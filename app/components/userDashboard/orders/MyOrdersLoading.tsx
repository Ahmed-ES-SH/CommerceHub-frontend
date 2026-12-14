import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The static shell while the orders load: the awning's stripes and room for
  two shop windows, so the real page does not jump when it arrives.
*/
export default function MyOrdersLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "myOrders");

  return (
    <div role="status" aria-busy="true">
      <div className="awning h-[232px] after:hidden" />
      <div className="site-wrap py-12">
        <span className="sr-only">{t.loading}</span>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="h-[300px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse" />
          <div className="h-[300px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse" />
        </div>
      </div>
    </div>
  );
}
