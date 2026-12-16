"use client";

import VendorOrderAddress from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderAddress";
import VendorOrderCancel from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderCancel";
import VendorOrderDelivery from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderDelivery";
import VendorOrderDialog from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderDialog";
import VendorOrderHeading from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderHeading";
import VendorOrderItems from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderItems";
import VendorOrderMoney from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderMoney";
import VendorOrderPackingSlip from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderPackingSlip";
import VendorOrderTimeline from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderTimeline";
import type { VendorOrderNeighbours } from "@/app/helpers/dashboard/getVendorOrder";
import { getVendorOrderView } from "@/app/helpers/dashboard/vendorOrderView";
import useVendorOrder from "@/app/hooks/dashboard/useVendorOrder";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus, VendorOrder } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

/*
  One order of the seller (build notes 7): wide screens put the items and the
  money card in the first two columns and the address and timeline beside
  them; phones stack the same sections. A suspended store keeps its delivery
  steps and loses the cancel button.
*/
export default function VendorOrderDetails({
  locale,
  order: initialOrder,
  storeStatus,
  storeName,
  scenario,
  neighbours,
  now,
}: {
  locale: Locale;
  order: VendorOrder;
  storeStatus: StoreStatus;
  storeName: string;
  scenario: string;
  neighbours: VendorOrderNeighbours;
  now: string;
}) {
  const state = useVendorOrder(initialOrder);
  const order = state.order;
  const view = getVendorOrderView(order, storeStatus);

  return (
    <>
      <div className={cn("flex flex-col gap-6", view.steps && "print:hidden")}>
        <VendorOrderHeading locale={locale} order={order} scenario={scenario} neighbours={neighbours} />
        <VendorOrderDelivery locale={locale} order={order} view={view} onAsk={state.ask} />
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:grid-rows-[auto_1fr]">
          <VendorOrderItems locale={locale} order={order} showPrint={view.steps} />
          <div className="flex flex-col gap-6 lg:col-start-3 lg:row-span-2 lg:row-start-1">
            <VendorOrderAddress address={order.shipping_address} />
            <VendorOrderTimeline locale={locale} order={order} />
          </div>
          <VendorOrderMoney locale={locale} order={order} view={view} now={now} />
        </div>
        <VendorOrderCancel locale={locale} order={order} cancel={view.cancel} onAsk={() => state.ask("cancel")} />
        {view.next && <div aria-hidden="true" className="h-24 md:hidden" />}
        <VendorOrderDialog
          locale={locale}
          order={order}
          question={state.question}
          open={state.open}
          busy={state.busy}
          failed={state.failed}
          onClose={state.close}
          onConfirm={state.confirm}
        />
      </div>
      {view.steps && <VendorOrderPackingSlip locale={locale} order={order} storeName={storeName} />}
    </>
  );
}
