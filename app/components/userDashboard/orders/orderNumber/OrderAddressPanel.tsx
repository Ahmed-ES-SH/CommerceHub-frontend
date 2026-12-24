import { Fragment } from "react";
import { MapPin } from "lucide-react";
import { countryName } from "@/app/helpers/global/countryName";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { order: ShopperOrder; locale: Locale };

export default function OrderAddressPanel({ order, locale }: Props) {
  const t = useTranslation("myOrders.details");
  const joiner = useTranslation("common.listJoiner");
  const address = order.shipping_address;
  const placeParts = [
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.postal_code,
    countryName(address.country, locale),
  ].filter((part): part is string => Boolean(part));

  return (
    <section
      aria-labelledby="ship-to-heading"
      className="flex flex-col print:block lg:col-start-1 lg:row-start-1"
    >
      <div className="flex flex-1 flex-col gap-6 rounded-t-2xl bg-canvas-white p-6 sm:p-8 print:flex-none print:gap-3 print:p-0">
        <div className="flex items-center gap-3">
          <MapPin aria-hidden="true" focusable="false" className="size-8 shrink-0 text-night-ink" />
          <h2 id="ship-to-heading" className="font-heading text-[1.9rem] leading-tight font-extrabold text-night-ink max-sm:text-[1.6rem]">
            {t.shipTo}
          </h2>
        </div>
        <address className="flex flex-col items-start gap-0.5 text-[1.05rem] leading-6 font-semibold not-italic text-night-ink">
          {/* The spans keep the page's direction, so each line starts at its side; <bdi> keeps each part's order. */}
          <span>
            <bdi>{address.recipient_name}</bdi>
          </span>
          <span>
            {placeParts.map((part, index) => (
              <Fragment key={`${index}-${part}`}>
                {index > 0 && joiner}
                <bdi>{part}</bdi>
              </Fragment>
            ))}
          </span>
          {address.phone && (
            <span>
              <bdi dir="ltr">{address.phone}</bdi>
            </span>
          )}
        </address>
      </div>
      <div aria-hidden="true" className="kerb -ms-1.5 -me-1.5 print:hidden" />
    </section>
  );
}
