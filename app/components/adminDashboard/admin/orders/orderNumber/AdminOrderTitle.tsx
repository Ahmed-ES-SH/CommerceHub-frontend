import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The way back and the order number while the record is loading or its load failed. */
export default function AdminOrderTitle({ locale, orderNumber }: { locale: Locale; orderNumber: string }) {
  const t = getTranslations(locale, "adminOrderDetails");

  return (
    <DashboardPageHeading
      title={richMessage(t.title, {
        number: <bdi dir="ltr" className="tnum">{orderNumber}</bdi>,
      })}
      back={{ href: routes.admin.orders(locale), label: t.back }}
    />
  );
}
