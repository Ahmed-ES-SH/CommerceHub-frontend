import VendorOrdersEmpty from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersEmpty";
import VendorOrdersFailure from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersFailure";
import VendorOrdersHeading from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersHeading";
import VendorOrdersNext from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersNext";
import VendorOrdersNumbers from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersNumbers";
import VendorOrdersPanel from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersPanel";
import { loadVendorOrders } from "@/app/helpers/dashboard/loadVendorOrders";
import { ordersAddress } from "@/app/helpers/dashboard/vendorOrdersView";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";

export type VendorOrdersSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's orders (build notes 7). The search word, the three filters,
  the sort and the page come from the address; a value the API does not know
  is no filter or the default sort, and a page that is not a number is page
  1. A store with no orders at all gets the empty state instead of the
  panels and the filters.
*/
export default async function VendorOrdersScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorOrdersSearchParams;
}) {
  await requireStoreOwner(locale);
  const address = ordersAddress(await searchParams);
  const outcome = await loadVendorOrders(address);

  if (!outcome.ok) {
    return (
      <>
        <VendorOrdersHeading locale={locale} />
        <VendorOrdersFailure />
      </>
    );
  }

  const { list } = outcome;
  const { filters, q, sort } = address;

  return (
    <>
      <VendorOrdersHeading locale={locale} />
      {list.counts.all > 0 ? (
        <>
          <VendorOrdersNext locale={locale} order={list.next_to_prepare} />
          <VendorOrdersNumbers
            locale={locale}
            numbers={list.confirmed_by_delivery}
            filters={filters}
            q={q}
            sort={sort}
          />
          <VendorOrdersPanel locale={locale} list={list} filters={filters} q={q} sort={sort} />
        </>
      ) : (
        <VendorOrdersEmpty locale={locale} />
      )}
    </>
  );
}
