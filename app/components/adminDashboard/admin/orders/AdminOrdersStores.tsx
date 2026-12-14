import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import { adminOrdersHref, type AdminOrdersFilters } from "@/app/helpers/dashboard/adminOrdersView";
import type { AdminOrdersAnswer } from "@/app/helpers/dashboard/getAdminOrders";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  How many orders there are, and the stores with the newest ones as a quick
  Store filter. The numbers never follow the filters. The chosen tile leads
  back to all stores (build notes 12). On a phone the tiles are one row that
  scrolls inside the panel.
*/
export default function AdminOrdersStores({
  locale,
  orders,
  filters,
  scenario,
}: {
  locale: Locale;
  orders: AdminOrdersAnswer;
  filters: AdminOrdersFilters;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOrders").allOrders;

  return (
    <section
      aria-labelledby="orders-all-title"
      className="flex min-w-0 flex-col justify-between gap-5 rounded-2xl bg-awning-mist p-6 text-night-ink max-sm:p-4"
    >
      <div className="flex flex-col gap-2">
        <h2 id="orders-all-title" className="text-headline">{t.title}</h2>
        <p className="flex flex-wrap items-baseline gap-x-3">
          <span className="tnum font-heading text-[2.6rem] leading-none font-extrabold">
            {formatNumber(orders.all_count, locale)}
          </span>
          <span className="font-semibold text-dusk-ink">
            {formatPlural(t.fromStores, orders.stores_with_orders_count, locale)}
          </span>
        </p>
      </div>
      <div className="flex min-w-0 flex-col gap-2">
        <p id="orders-stores-hint" className="text-[0.92rem] font-semibold">{t.pickStore}</p>
        {/* The padding keeps the ring of a chosen tile inside the scrolling row. */}
        <ul aria-labelledby="orders-stores-hint" className="-mx-2 flex gap-2 p-2 max-sm:overflow-x-auto sm:flex-wrap">
          {orders.newest_order_stores.map((store) => {
            const chosen = store.slug === filters.store;
            return (
              <li key={store.slug} className="flex-none">
                <Link
                  href={adminOrdersHref(locale, { ...filters, store: chosen ? null : store.slug }, scenario)}
                  scroll={false}
                  aria-current={chosen ? "true" : undefined}
                  className="group flex w-18 flex-col items-center gap-2 text-center"
                >
                  <AdminStoreTile
                    store={store}
                    className={cn(
                      "size-16 font-heading text-[1.2rem] font-extrabold",
                      chosen
                        ? "ring-4 ring-night-ink ring-offset-2 ring-offset-awning-mist"
                        : "group-hover:ring-2 group-hover:ring-night-ink",
                    )}
                  />
                  <bdi className="text-[0.8rem] leading-tight font-semibold">{store.name}</bdi>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
