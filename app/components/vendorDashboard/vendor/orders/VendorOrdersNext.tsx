import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import PillLink from "@/app/components/global/PillLink";
import VendorOrderThumb from "@/app/components/vendorDashboard/shared/VendorOrderThumb";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  "Next to prepare" (build notes 7): the oldest order that is confirmed, paid
  and not started, in one compact row, with a button that opens it. With
  none, the row says so instead.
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
      className="rounded-2xl border border-kerb-line bg-canvas-white p-4"
    >
      {order ? (
        <div className="flex flex-wrap items-center gap-4">
          <VendorOrderThumb
            image={order.first_item.image}
            icon={order.first_item.icon}
            name={order.first_item.name}
            size="lg"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h2 id="next-to-prepare-heading" className="text-sm font-semibold text-dusk-ink">
              {t.title}
            </h2>
            <p className="tnum text-[1.15rem] font-bold text-night-ink">
              <bdi dir="ltr">{order.number}</bdi>
            </p>
            <p className="text-[0.95rem] leading-relaxed text-dusk-ink">
              <bdi>{order.customer.name}</bdi>
              <Dot />
              <bdi className="whitespace-nowrap">{order.ship_city}</bdi>
              <Dot />
              <bdi className="whitespace-nowrap">{formatPlural(t.items, order.item_count, locale)}</bdi>
              <Dot />
              <Money cents={order.total_cents} locale={locale} />
              <Dot />
              <bdi>
                {richMessage(t.placed, {
                  date: <LocalTime iso={order.placed_at} locale={locale} kind="day" />,
                })}
              </bdi>
            </p>
          </div>
          <PillLink
            href={routes.vendor.order(locale, order.number)}
            variant="accent"
            className="max-sm:w-full"
          >
            {t.open}
          </PillLink>
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          <h2 id="next-to-prepare-heading" className="text-sm font-semibold text-dusk-ink">
            {t.title}
          </h2>
          <p className="text-[0.95rem] text-night-ink">{t.none}</p>
        </div>
      )}
    </section>
  );
}

/* The space before the dot doesn't break, so a wrapped line never starts with one. */
function Dot() {
  return (
    <>
      <span aria-hidden="true" className="px-1">{"\u00A0·"}</span>{" "}
    </>
  );
}
