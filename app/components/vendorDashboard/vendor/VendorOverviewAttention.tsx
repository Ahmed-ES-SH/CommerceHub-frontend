import { Package } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { vendorOrderSearchHref } from "@/app/helpers/dashboard/vendorOrderSearchHref";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The line of what the seller has to do (build notes 04): an order that waits
  to be packed. The link looks that order up in the list. A store with nothing
  to pack has no line.
*/
export default function VendorOverviewAttention({
  locale,
  order,
  count,
}: {
  locale: Locale;
  /** The order that waits to be packed. */
  order: VendorOrderSummary | null;
  /** How many orders wait to be packed. */
  count: number;
}) {
  const t = getTranslations(locale, "vendorOverview").attention;
  if (!order) return null;

  return (
    <section className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-kerb-line bg-canvas-white px-5 py-2.5">
      <Package className="size-5 shrink-0 text-night-ink" aria-hidden="true" focusable="false" />
      <p className="text-[0.98rem] font-semibold text-night-ink">
        {formatPlural(t.ordersToPrepare, count, locale)}
      </p>
      <PillLink
        href={vendorOrderSearchHref(locale, order.number)}
        variant="lineSmall"
        className="max-md:ms-auto"
      >
        {t.seeOrder}
      </PillLink>
    </section>
  );
}
