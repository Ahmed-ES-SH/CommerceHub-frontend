import { notFound } from "next/navigation";
import VendorOrderDetails from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderDetails";
import VendorOrderFailure from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderFailure";
import {
  getVendorOrder,
  getVendorOrderNeighbours,
  vendorOrderNow,
} from "@/app/helpers/dashboard/getVendorOrder";
import { getSampleStore } from "@/app/helpers/dashboard/getSampleStore";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

export type VendorOrderSearchParams = Promise<Record<string, string | string[] | undefined>>;

type Loaded = { ok: true; order: VendorOrder | null } | { ok: false };

/* A failed load is the contract's normal error: the panel, not "page not found". */
async function loadOrder(orderNumber: string, scenario: string): Promise<Loaded> {
  try {
    return { ok: true, order: await getVendorOrder(orderNumber, scenario) };
  } catch (error) {
    console.error(error);
    return { ok: false };
  }
}

/*
  One order of the seller (build notes 7). A wrong number and another
  store's order look the same: "Page not found", never a sign that the order
  exists. The money comes ready from the order; the page adds nothing up.
*/
export default async function VendorOrderScreen({
  locale,
  orderNumber,
  searchParams,
}: {
  locale: Locale;
  orderNumber: string;
  searchParams: VendorOrderSearchParams;
}) {
  await requireStoreOwner(locale);
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const outcome = await loadOrder(orderNumber, scenario);

  if (!outcome.ok) return <VendorOrderFailure />;
  if (!outcome.order) notFound();

  const store = getSampleStore(params);

  return (
    <VendorOrderDetails
      // A new order number starts from the server's order, not from the last answer.
      key={outcome.order.id}
      locale={locale}
      order={outcome.order}
      storeStatus={store.status}
      storeName={store.name}
      scenario={scenario}
      neighbours={getVendorOrderNeighbours(outcome.order.number)}
      now={vendorOrderNow(scenario)}
    />
  );
}
