import type { ReactNode } from "react";
import MyOrdersAwning from "@/app/components/userDashboard/orders/MyOrdersAwning";
import MyOrdersEmpty from "@/app/components/userDashboard/orders/MyOrdersEmpty";
import MyOrdersFailure from "@/app/components/userDashboard/orders/MyOrdersFailure";
import MyOrdersFilters from "@/app/components/userDashboard/orders/MyOrdersFilters";
import MyOrdersList from "@/app/components/userDashboard/orders/MyOrdersList";
import MyOrdersLoading from "@/app/components/userDashboard/orders/MyOrdersLoading";
import MyOrdersNoMatch from "@/app/components/userDashboard/orders/MyOrdersNoMatch";
import MyOrdersPagination from "@/app/components/userDashboard/orders/MyOrdersPagination";
import StillInCart from "@/app/components/userDashboard/orders/StillInCart";
import SignedInOnly from "@/app/components/userDashboard/shared/SignedInOnly";
import { getMyOrders, type MyOrdersList as MyOrdersListData } from "@/app/helpers/dashboard/getMyOrders";
import { readMyOrdersAddress, myOrdersHref, type MyOrdersAddress } from "@/app/helpers/dashboard/myOrdersView";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type MyOrdersSearchParams = Promise<Record<string, string | string[] | undefined>>;

type MyOrdersScreenProps = {
  locale: Locale;
  searchParams: MyOrdersSearchParams;
};

function ordersSection(
  locale: Locale,
  orderPage: MyOrdersListData | null,
  address: MyOrdersAddress,
): ReactNode {
  if (!orderPage) return <MyOrdersFailure />;
  if (orderPage.orderCount === 0) return <MyOrdersEmpty locale={locale} />;
  if (orderPage.data.length === 0) {
    return <MyOrdersNoMatch locale={locale} scenario={address.scenario} />;
  }
  return (
    <div className="flex flex-col gap-6">
      <MyOrdersList locale={locale} orders={orderPage.data} />
      <MyOrdersPagination locale={locale} meta={orderPage.meta} address={address} />
    </div>
  );
}

/*
  Reads `?status=`, `?q=`, `?page=` and the review switch `?mock=`, then lays
  out one of the states from build notes 18: the filter row and windows, an
  empty list, a search with no matches, or a load error.
*/
export default async function MyOrdersScreen({ locale, searchParams }: MyOrdersScreenProps) {
  const searchValues = await searchParams;
  const scenario = getMockScenario(searchValues);
  const requestedPage = Number.parseInt(firstValue(searchValues.page), 10) || 1;
  const address = readMyOrdersAddress({
    status: firstValue(searchValues.status),
    q: firstValue(searchValues.q),
    page: requestedPage,
    scenario,
  });
  const ordersAnswer = await getMyOrders({
    page: address.page,
    scenario,
    status: address.status,
    q: address.q,
  });
  const orderPage = ordersAnswer.ok ? ordersAnswer.list : null;
  const summary =
    orderPage && orderPage.orderCount > 0
      ? { orders: orderPage.orderCount, stores: orderPage.storeCount }
      : null;

  return (
    <SignedInOnly
      locale={locale}
      returnTo={myOrdersHref(locale, address)}
      fallback={<MyOrdersLoading locale={locale} />}
    >
      <main id="main" className="flex-1">
        <MyOrdersAwning locale={locale} summary={summary} />
        <div className="site-wrap pt-12 pb-12">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              {orderPage && orderPage.orderCount > 0 && (
                <MyOrdersFilters locale={locale} address={address} counts={orderPage.filterCounts} />
              )}
              {ordersSection(locale, orderPage, address)}
            </div>
            {orderPage && <StillInCart />}
          </div>
        </div>
      </main>
    </SignedInOnly>
  );
}
