import Link from "next/link";
import AdminOrderPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderPanel";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { hiddenPerson } from "@/app/helpers/dashboard/hidePeople";
import { countryName } from "@/app/helpers/global/countryName";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { AdminOrder } from "@/app/lib/global/orderTypes";

/** The address as lines. The recipient is named only when it is someone else than the customer. */
function addressLines({ customer, shipping_address: address }: AdminOrder, locale: Locale): string[] {
  const recipient = address.recipient_name === customer.name ? "" : address.recipient_name;
  const place = [address.city, address.state, address.postal_code].filter(Boolean).join(" ");
  return [recipient, address.line1, address.line2, place, countryName(address.country, locale)].filter(
    (line): line is string => Boolean(line),
  );
}

/* Who ordered, with the email and address; the name links to their user record unless it is masked. */
export default function AdminOrderCustomerPanel({
  locale,
  order,
  scenario,
}: {
  locale: Locale;
  order: AdminOrder;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOrderDetails").customer;
  const hidden = order.customer.name === hiddenPerson.name;

  return (
    <AdminOrderPanel id="order-customer-title" title={t.title}>
      <div className="flex flex-col gap-1">
        <p className="text-[1.05rem] font-bold">
          {hidden ? (
            <bdi>{order.customer.name}</bdi>
          ) : (
            <Link
              href={withScenario(routes.admin.users(locale, { q: order.customer.name }), scenario)}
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
        {addressLines(order, locale).map((line, index) => (
          <span key={`${index}:${line}`} className="block">
            <bdi>{line}</bdi>
          </span>
        ))}
      </address>
    </AdminOrderPanel>
  );
}
