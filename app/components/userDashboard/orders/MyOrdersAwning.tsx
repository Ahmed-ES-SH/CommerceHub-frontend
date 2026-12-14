import Link from "next/link";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

type MyOrdersSummary = { orders: number; stores: number };

type MyOrdersAwningProps = {
  locale: Locale;
  /** Null while the orders load, and when there are none. */
  summary: MyOrdersSummary | null;
};

const pill =
  "inline-flex h-11 items-center justify-center rounded-full px-6 text-[0.95rem] font-bold whitespace-nowrap focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marigold";

/*
  The striped awning over My orders (build notes 18): the page title, the
  counts, and the two shopper tabs. "My orders" is the current page;
  "Account settings" goes to the page T056 builds.
*/
export default function MyOrdersAwning({ locale, summary }: MyOrdersAwningProps) {
  const t = getTranslations(locale, "myOrders");
  const common = getTranslations(locale, "common");

  const lede = summary
    ? formatMessage(summary.stores > 0 ? t.summary.withStores : t.summary.ordersOnly, {
        orders: formatPlural(t.counts.orders, summary.orders, locale),
        stores: formatPlural(t.counts.stores, summary.stores, locale),
      })
    : null;

  return (
    <section aria-label={t.title} className="awning focus-on-dark">
      <div className="site-wrap flex flex-col gap-6 pt-[42px] pb-[38px] lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-headline">{t.title}</h1>
          {lede && <p className="tnum text-[1.06rem] text-awning-mist">{lede}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span aria-current="page" className={cn(pill, "bg-canvas-white text-awning-cobalt-deep")}>
            {t.title}
          </span>
          <Link
            href={routes.account(locale)}
            className={cn(
              pill,
              "border-2 border-canvas-white text-canvas-white transition-colors duration-150 hover:bg-canvas-white hover:text-night-ink",
            )}
          >
            {common.account.accountSettings}
          </Link>
        </div>
      </div>
    </section>
  );
}
