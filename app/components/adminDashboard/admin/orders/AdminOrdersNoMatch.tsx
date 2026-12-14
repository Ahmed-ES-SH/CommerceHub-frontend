"use client";

import PillLink from "@/app/components/global/PillLink";
import { adminOrdersHref, NO_ORDER_FILTERS, ORDERS_COUNT_ID } from "@/app/helpers/dashboard/adminOrdersView";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The button goes away with this message, so the number of orders takes the focus. */
export default function AdminOrdersNoMatch({ locale, scenario }: { locale: Locale; scenario: string }) {
  const t = useTranslation("adminOrders.noMatch");

  return (
    <div className="flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <p className="text-[1.25rem] font-bold text-night-ink">{t.text}</p>
      <PillLink
        href={adminOrdersHref(locale, NO_ORDER_FILTERS, scenario)}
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
