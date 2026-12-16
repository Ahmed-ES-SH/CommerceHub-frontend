"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import LocalTime from "@/app/components/global/LocalTime";
import PillLink from "@/app/components/global/PillLink";
import VendorOrderBadges from "@/app/components/vendorDashboard/shared/VendorOrderBadges";
import type { VendorOrderNeighbours } from "@/app/helpers/dashboard/getVendorOrder";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

function orderHref(locale: Locale, number: string, scenario: string): string {
  const href = routes.vendor.order(locale, number);
  return scenario === "normal" ? href : `${href}?mock=${encodeURIComponent(scenario)}`;
}

/*
  The top of the order (build notes 7): the way back, the number, who placed
  it and when, the neighbouring orders, and the three statuses side by side,
  each with its own small label, never merged into one.
*/
export default function VendorOrderHeading({
  locale,
  order,
  scenario,
  neighbours,
}: {
  locale: Locale;
  order: VendorOrder;
  scenario: string;
  neighbours: VendorOrderNeighbours;
}) {
  const t = useTranslation("vendorOrders.details");
  const hasNeighbours = Boolean(neighbours.newer || neighbours.older);

  return (
    <div className="flex flex-col gap-2">
      <DashboardPageHeading
        className="max-md:gap-y-4"
        title={richMessage(t.title, { number: <bdi dir="ltr" className="tnum">{order.number}</bdi> })}
        description={richMessage(t.placed, {
          name: <bdi>{order.customer.name}</bdi>,
          date: <LocalTime iso={order.placed_at} locale={locale} kind="dateTime" />,
        })}
        back={{ href: routes.vendor.orders(locale), label: t.back }}
        action={
          hasNeighbours ? (
            <>
              {neighbours.newer && (
                <PillLink href={orderHref(locale, neighbours.newer, scenario)} variant="lineSmall">
                  <ChevronLeft aria-hidden="true" focusable="false" className="size-4 rtl:-scale-x-100" />
                  {t.newer}
                </PillLink>
              )}
              {neighbours.older && (
                <PillLink href={orderHref(locale, neighbours.older, scenario)} variant="lineSmall">
                  {t.older}
                  <ChevronRight aria-hidden="true" focusable="false" className="size-4 rtl:-scale-x-100" />
                </PillLink>
              )}
            </>
          ) : undefined
        }
      />
      <VendorOrderBadges order={order} />
    </div>
  );
}
