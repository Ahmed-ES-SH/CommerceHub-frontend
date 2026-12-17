import VendorOrderEarn from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderEarn";
import VendorOrderReceipt from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderReceipt";
import type { VendorOrderView } from "@/app/helpers/dashboard/vendorOrderView";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/*
  The buyer's receipt and the seller's earnings in one card (build notes 7):
  each keeps its own background and they stack on narrow screens.
*/
export default function VendorOrderMoney({
  locale,
  order,
  view,
  now,
}: {
  locale: Locale;
  order: VendorOrder;
  view: VendorOrderView;
  now: string;
}) {
  return (
    <div className="grid self-start overflow-hidden rounded-2xl border border-kerb-line bg-canvas-white md:grid-cols-2 lg:col-span-2 lg:row-start-2">
      <VendorOrderReceipt locale={locale} order={order} />
      <VendorOrderEarn locale={locale} order={order} view={view} now={now} />
    </div>
  );
}
