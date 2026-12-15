import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The static shell while one order loads: the awning's stripes and room for
  the delivery panel, the shop window and the two side panels, so the real
  page does not jump when it arrives.
*/
export default function OrderDetailsLoading({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "myOrders");

  return (
    <div role="status" aria-busy="true">
      <div className="awning h-[208px] after:hidden" />
      <div className="site-wrap py-10">
        <span className="sr-only">{t.details.loading}</span>
        <div className="flex flex-col gap-8">
          <div className="h-[220px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse" />
          <div className="h-[360px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse" />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="h-[260px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse" />
            <div className="h-[260px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
