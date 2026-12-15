import type { ReactNode } from "react";
import MyOrdersAwning from "@/app/components/userDashboard/orders/MyOrdersAwning";
import MyOrdersEmpty from "@/app/components/userDashboard/orders/MyOrdersEmpty";
import MyOrdersFailure from "@/app/components/userDashboard/orders/MyOrdersFailure";
import MyOrdersList from "@/app/components/userDashboard/orders/MyOrdersList";
import MyOrdersLoading from "@/app/components/userDashboard/orders/MyOrdersLoading";
import MyOrdersPagination from "@/app/components/userDashboard/orders/MyOrdersPagination";
import StillInCart from "@/app/components/userDashboard/orders/StillInCart";
import SignedInOnly from "@/app/components/userDashboard/shared/SignedInOnly";
import { getMyOrders, type MyOrdersList as MyOrdersListData } from "@/app/helpers/dashboard/getMyOrders";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export type MyOrdersSearchParams = Promise<Record<string, string | string[] | undefined>>;

type MyOrdersScreenProps = {
  locale: Locale;
  searchParams: MyOrdersSearchParams;
};

function ordersSection(
  locale: Locale,
  orderPage: MyOrdersListData | null,
  scenario: string,
): ReactNode {
  if (!orderPage) return <MyOrdersFailure />;
  if (orderPage.data.length === 0) return <MyOrdersEmpty locale={locale} />;
  return (
    <div className="flex flex-col gap-6">
      <MyOrdersList locale={locale} orders={orderPage.data} />
      <MyOrdersPagination locale={locale} meta={orderPage.meta} scenario={scenario} />
    </div>
  );
}

/*
  Reads `?page=` and the review switch `?mock=`, then lays out one of the
  states from build notes 18: the windows, an empty state, or a load error.
*/
export default async function MyOrdersScreen({ locale, searchParams }: MyOrdersScreenProps) {
  const searchValues = await searchParams;
  const scenario = getMockScenario(searchValues);
  const requestedPage = Number.parseInt(firstValue(searchValues.page), 10) || 1;
  const ordersAnswer = await getMyOrders({ page: requestedPage, scenario });
  const orderPage = ordersAnswer.ok ? ordersAnswer.list : null;
  const summary =
    orderPage && orderPage.orderCount > 0
      ? { orders: orderPage.orderCount, stores: orderPage.storeCount }
      : null;

  return (
    <SignedInOnly
      locale={locale}
      returnTo={routes.myOrders(locale, requestedPage)}
      fallback={<MyOrdersLoading locale={locale} />}
    >
      <main id="main" className="flex-1">
        <MyOrdersAwning locale={locale} summary={summary} />
        <div className="site-wrap py-12">
          <div className="flex flex-col gap-10">
            {ordersSection(locale, orderPage, scenario)}
            {orderPage && <StillInCart />}
          </div>
        </div>
      </main>
    </SignedInOnly>
  );
}
