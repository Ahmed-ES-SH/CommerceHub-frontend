"use client";

import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The way back and the order number while the record is loading or its load failed. */
export default function AdminOrderTitle({
  locale,
  orderNumber,
}: {
  locale: Locale;
  orderNumber: string;
}) {
  const t = useTranslation("adminOrderDetails");
  const scenario = useMockScenario();

  return (
    <DashboardPageHeading
      title={richMessage(t.title, {
        number: <bdi dir="ltr" className="tnum">{orderNumber}</bdi>,
      })}
      back={{
        href: withScenario(routes.admin.orders(locale), scenario),
        label: t.back,
      }}
    />
  );
}
