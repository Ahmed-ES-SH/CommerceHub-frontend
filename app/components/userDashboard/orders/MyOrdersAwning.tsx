import ShopperTabs from "@/app/components/userDashboard/shared/ShopperTabs";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

type MyOrdersSummary = { orders: number; stores: number };

type MyOrdersAwningProps = {
  locale: Locale;
  /** Null while the orders load, and when there are none. */
  summary: MyOrdersSummary | null;
};

/*
  The compact awning over My orders: the title on the left, the summary under
  it, and the two shopper tabs on the title row from wide screens.
*/
export default function MyOrdersAwning({ locale, summary }: MyOrdersAwningProps) {
  const t = getTranslations(locale, "myOrders");

  const lede = summary
    ? formatMessage(summary.stores > 0 ? t.summary.withStores : t.summary.ordersOnly, {
        orders: formatPlural(t.counts.orders, summary.orders, locale),
        stores: formatPlural(t.counts.stores, summary.stores, locale),
      })
    : null;

  return (
    <section aria-label={t.title} className="awning-compact focus-on-dark">
      <div className="site-wrap flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-tool-title text-canvas-white">{t.title}</h1>
          {lede && <p className="tnum text-[0.98rem] text-awning-mist">{lede}</p>}
        </div>
        <ShopperTabs locale={locale} label={t.sections} current="orders" />
      </div>
    </section>
  );
}
