import Link from "next/link";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The line of what the seller has to do (build notes 04): an order that waits
  to be packed. The link opens that order. A store with nothing to pack has
  no line.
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
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-awning-mist p-6">
      <p className="text-[0.98rem] font-semibold text-night-ink">
        {formatPlural(t.ordersToPrepare, count, locale)}
      </p>
      <Link
        href={routes.vendor.order(locale, order.number)}
        className="inline-flex min-h-11 items-center text-[0.9rem] font-semibold text-awning-cobalt hover:underline"
      >
        {t.seeOrder}
      </Link>
    </section>
  );
}
