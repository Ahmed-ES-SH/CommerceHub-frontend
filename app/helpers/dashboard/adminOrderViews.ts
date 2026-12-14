import type { AdminOrder, OrderHistoryEntry, ShippingAddress } from "@/app/lib/global/orderTypes";
import { hiddenPerson, isSampleAccount, shouldHideAccount } from "@/app/helpers/dashboard/hidePeople";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";

function demoAddress(address: ShippingAddress): ShippingAddress {
  return {
    ...address,
    recipient_name: hiddenPerson.name,
    line1: "",
    line2: "",
    state: "",
    postal_code: "",
    phone: "",
  };
}

function demoHistory(history: OrderHistoryEntry[], order: AdminOrder): OrderHistoryEntry[] {
  const sampleCustomer = isSampleAccount(order.customer.email);
  return history.map((entry) => {
    if (entry.actor_type === "system" || entry.actor_type === "stripe") return entry;
    const isKnownSampleCustomer = sampleCustomer && entry.actor_type === "customer";
    return { ...entry, actor_name: isKnownSampleCustomer ? entry.actor_name : hiddenPerson.name };
  });
}

export function demoSafeOrder(order: AdminOrder): AdminOrder {
  const redactCustomer = shouldHideAccount(order.customer.email);
  const ownerEmail = adminStoreRecords.find((store) => store.slug === order.store.slug)?.owner.email;
  const redactOwner = shouldHideAccount(ownerEmail);
  return {
    ...order,
    store: { ...order.store, owner_name: redactOwner ? hiddenPerson.name : order.store.owner_name },
    customer: redactCustomer ? { ...order.customer, ...hiddenPerson } : order.customer,
    shipping_address: redactCustomer ? demoAddress(order.shipping_address) : order.shipping_address,
    history: demoHistory(order.history, order),
  };
}
