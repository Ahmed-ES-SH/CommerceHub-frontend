"use client";

import type { Ref } from "react";
import AdminOrderCopyNumber from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCopyNumber";
import AdminOrderBadges from "@/app/components/adminDashboard/shared/AdminOrderBadges";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import LocalTime from "@/app/components/global/LocalTime";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The record heading: back to the list, the order number with copy, placement line, then the three status pills. */
export default function AdminOrderHeading({
  locale,
  order,
  titleRef,
}: {
  locale: Locale;
  order: AdminOrderProgress;
  titleRef: Ref<HTMLSpanElement>;
}) {
  const t = useTranslation("adminOrderDetails");
  const scenario = useMockScenario();

  return (
    <div className="flex flex-col gap-3">
      <DashboardPageHeading
        title={
          <span ref={titleRef} tabIndex={-1} className="outline-none">
            {richMessage(t.title, { number: <bdi dir="ltr" className="tnum">{order.number}</bdi> })}
          </span>
        }
        description={richMessage(t.placed, {
          customer: <bdi>{order.customer_name}</bdi>,
          date: <LocalTime iso={order.placed_at} locale={locale} kind="dateTime" className="whitespace-nowrap" />,
        })}
        back={{
          href: withScenario(routes.admin.orders(locale), scenario),
          label: t.back,
        }}
        action={<AdminOrderCopyNumber number={order.number} />}
      />
      <AdminOrderBadges order={order} />
    </div>
  );
}
