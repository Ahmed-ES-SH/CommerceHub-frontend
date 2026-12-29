import Link from "next/link";
import AdminOrderPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderPanel";
import AddressLines from "@/app/components/global/AddressLines";
import { countryName } from "@/app/helpers/global/countryName";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { AdminOrder } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

/** The address as lines. The recipient is named only when it is someone else than the customer. */
function addressLines({ customer, shipping_address: address }: AdminOrder, locale: Locale): string[] {
  const recipient = address.recipient_name === customer.name ? "" : address.recipient_name;
  const place = [address.city, address.state, address.postal_code].filter(Boolean).join(" ");
  return [recipient, address.line1, address.line2, place, countryName(address.country, locale)].filter(
    (line): line is string => Boolean(line),
  );
}

/*
  Who ordered, with the email and address. From a demo viewer the API has
  already hidden the name and the email, and all of the address but the city
  and the country. The name opens Users searched for it, unless it is masked.
*/
export default function AdminOrderCustomerPanel({ locale, order }: { locale: Locale; order: AdminOrder }) {
  const t = getTranslations(locale, "adminOrderDetails").customer;

  return (
    <AdminOrderPanel id="order-customer-title" title={t.title}>
      <div className="flex flex-col gap-1">
        <p className="text-[1.05rem] font-bold">
          {order.customer.is_hidden ? (
            <bdi>{order.customer.name}</bdi>
          ) : (
            <Link
              href={routes.admin.users(locale, { q: order.customer.name })}
              className="relative inline-block text-awning-cobalt hover:underline after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']"
            >
              <bdi>{order.customer.name}</bdi>
            </Link>
          )}
        </p>
        <p className="text-[0.92rem] break-all text-dusk-ink">
          <bdi dir="ltr">{order.customer.email}</bdi>
        </p>
      </div>
      <address className="flex flex-col gap-0.5 border-t border-kerb-line pt-3 text-[0.95rem] not-italic">
        <AddressLines lines={addressLines(order, locale)} />
      </address>
    </AdminOrderPanel>
  );
}
