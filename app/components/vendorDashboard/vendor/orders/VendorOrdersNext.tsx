import Money from "@/app/components/global/Money";
import PillLink from "@/app/components/global/PillLink";
import VendorOrderThumb from "@/app/components/vendorDashboard/shared/VendorOrderThumb";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  "Next to prepare" (build notes 7): the oldest order that is confirmed, paid
  and not started, with one button that opens it. With none, it says so.
*/
export default function VendorOrdersNext({
  locale,
  order,
}: {
  locale: Locale;
  order: VendorOrderSummary | null;
}) {
  const t = getTranslations(locale, "vendorOrders").next;

  return (
    <section
      aria-labelledby="next-to-prepare-heading"
      className="flex flex-col justify-between gap-4 rounded-2xl bg-awning-mist p-6"
    >
      <h2 id="next-to-prepare-heading" className="font-heading text-[1.25rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      {order ? (
        <div className="flex flex-wrap items-center gap-5 sm:flex-nowrap">
          <VendorOrderThumb
            image={order.first_item.image}
            icon={order.first_item.icon}
            name={order.first_item.name}
            size="lg"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <p dir="ltr" className="tnum font-heading text-[1.7rem] leading-none font-extrabold text-night-ink">
              {order.number}
            </p>
            <p className="text-[1rem] font-semibold text-night-ink">
              {richMessage(t.who, {
                name: <bdi>{order.customer.name}</bdi>,
                city: <bdi>{order.ship_city}</bdi>,
              })}
            </p>
            <p className="tnum text-[0.95rem] text-dusk-ink">
              {richMessage(t.summary, {
                items: formatPlural(t.items, order.item_count, locale),
                total: <Money cents={order.total_cents} locale={locale} />,
                date: formatVendorDate(order.placed_at, locale),
              })}
            </p>
            <div className="pt-2">
              <PillLink href={routes.vendor.order(locale, order.number)} variant="accent">
                {t.open}
              </PillLink>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-[1rem] text-night-ink">{t.none}</p>
      )}
    </section>
  );
}
