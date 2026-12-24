import Link from "next/link";
import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import EmptyPanel from "@/app/components/global/EmptyPanel";
import VendorOrderCards from "@/app/components/vendorDashboard/shared/VendorOrderCards";
import VendorOrderTable from "@/app/components/vendorDashboard/shared/VendorOrderTable";
import { vendorOrderSearchHref } from "@/app/helpers/dashboard/vendorOrderSearchHref";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The recent orders of the store (build notes 04): a table for the wide
  screens and cards for the phones, both from the same orders. A store with
  no orders yet says so instead of showing an empty table.
*/
export default function VendorOverviewOrders({
  locale,
  orders,
}: {
  locale: Locale;
  orders: VendorOrderSummary[];
}) {
  const t = getTranslations(locale, "vendorOverview").orders;
  const hrefFor = (orderNumber: string) => vendorOrderSearchHref(locale, orderNumber);

  return (
    <section aria-labelledby="recent-orders-heading" className="flex flex-col gap-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="recent-orders-heading" className="text-[1.25rem] font-bold text-night-ink">
          {t.title}
        </h2>
        <Link
          href={routes.vendor.orders(locale)}
          className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
        >
          {t.seeAll}
        </Link>
      </div>
      {orders.length === 0 ? (
        <EmptyPanel title={t.emptyTitle} body={t.emptyText} />
      ) : (
        <DashboardListFrame>
          <VendorOrderTable locale={locale} orders={orders} hrefFor={hrefFor} />
          <VendorOrderCards locale={locale} orders={orders} hrefFor={hrefFor} />
        </DashboardListFrame>
      )}
    </section>
  );
}
