"use client";

import PillLink from "@/app/components/global/PillLink";
import { adminOrdersHref, NO_ORDER_FILTERS } from "@/app/helpers/dashboard/adminOrdersView";
import { focusOrdersCount } from "@/app/helpers/dashboard/ordersCount";
import type { OrderSort } from "@/app/helpers/dashboard/vendorOrdersView";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The button goes away with this message, so the number of orders takes the focus. */
export default function AdminOrdersNoMatch({
  locale,
  sort,
}: {
  locale: Locale;
  sort: OrderSort | null;
}) {
  const t = useTranslation("adminOrders.noMatch");

  return (
    <div className="flex flex-col items-start gap-3 py-8 max-sm:py-6">
      <p className="text-[1.05rem] font-bold text-night-ink">{t.text}</p>
      <PillLink
        href={adminOrdersHref(locale, { filters: NO_ORDER_FILTERS, q: "", sort })}
        scroll={false}
        variant="line"
        className="min-h-11"
        onClick={focusOrdersCount}
      >
        {t.clear}
      </PillLink>
    </div>
  );
}
