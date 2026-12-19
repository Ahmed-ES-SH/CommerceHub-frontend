"use client";

import PillLink from "@/app/components/global/PillLink";
import { adminOrdersHref, NO_ORDER_FILTERS, ORDERS_COUNT_ID } from "@/app/helpers/dashboard/adminOrdersView";
import type { OrderSort } from "@/app/helpers/dashboard/vendorOrdersView";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The button goes away with this message, so the number of orders takes the focus. */
export default function AdminOrdersNoMatch({
  locale,
  sort,
  scenario,
}: {
  locale: Locale;
  sort: OrderSort | null;
  scenario: string;
}) {
  const t = useTranslation("adminOrders.noMatch");

  return (
    <div className="flex flex-col items-start gap-3 py-8 max-sm:py-6">
      <p className="text-[1.05rem] font-bold text-night-ink">{t.text}</p>
      <PillLink
        href={adminOrdersHref(locale, { filters: NO_ORDER_FILTERS, q: "", sort, scenario })}
        scroll={false}
        variant="line"
        className="min-h-11"
        onClick={() => document.getElementById(ORDERS_COUNT_ID)?.focus()}
      >
        {t.clear}
      </PillLink>
    </div>
  );
}
