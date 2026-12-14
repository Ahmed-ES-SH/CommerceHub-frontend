"use client";

import VendorOrderAddress from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderAddress";
import VendorOrderCancel from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderCancel";
import VendorOrderDelivery from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderDelivery";
import VendorOrderDialog from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderDialog";
import VendorOrderEarn from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderEarn";
import VendorOrderHeading from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderHeading";
import VendorOrderItems from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderItems";
import VendorOrderReceipt from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderReceipt";
import VendorOrderTimeline from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderTimeline";
import { getVendorOrderView } from "@/app/helpers/dashboard/vendorOrderView";
import useVendorOrder from "@/app/hooks/dashboard/useVendorOrder";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus, VendorOrder } from "@/app/lib/global/orderTypes";

/*
  One order of the seller (build notes 7). In a phone's single column the
  sections follow the order the seller works in: statuses, delivery, items,
  address, what the customer paid, what the seller earns, the timeline and
  the cancel row. A suspended store keeps its delivery steps and loses the
  cancel button.
*/
export default function VendorOrderDetails({
  locale,
  order: initialOrder,
  storeStatus,
  now,
}: {
  locale: Locale;
  order: VendorOrder;
  storeStatus: StoreStatus;
  now: string;
}) {
  const state = useVendorOrder(initialOrder);
  const order = state.order;
  const view = getVendorOrderView(order, storeStatus);

  return (
    <>
      <VendorOrderHeading locale={locale} order={order} />
      <VendorOrderDelivery locale={locale} order={order} view={view} onAsk={state.ask} />
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        <VendorOrderItems locale={locale} order={order} />
        <VendorOrderAddress address={order.shipping_address} />
      </div>
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        <VendorOrderReceipt locale={locale} order={order} />
        <VendorOrderEarn locale={locale} order={order} view={view} now={now} />
        <VendorOrderTimeline locale={locale} order={order} />
      </div>
      <VendorOrderCancel locale={locale} order={order} cancel={view.cancel} onAsk={() => state.ask("cancel")} />
      {/* Room for the next-step button that stays at the bottom of a phone. */}
      {view.next && <div aria-hidden="true" className="h-16 md:hidden" />}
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
    </>
  );
}
