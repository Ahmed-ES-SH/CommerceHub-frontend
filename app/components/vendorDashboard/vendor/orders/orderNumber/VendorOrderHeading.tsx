import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import LocalTime from "@/app/components/global/LocalTime";
import VendorOrderBadges from "@/app/components/vendorDashboard/shared/VendorOrderBadges";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

/*
  The top of the order (build notes 7): the way back, the number, who placed
  it and when, and the three statuses side by side, each with its own small
  label, never merged into one.
*/
export default function VendorOrderHeading({
  locale,
  order,
}: {
  locale: Locale;
  order: VendorOrder;
}) {
  const t = useTranslation("vendorOrders.details");

  return (
    <div className="flex flex-col gap-2">
      <Link
        href={routes.vendor.orders(locale)}
        className="inline-flex min-h-11 items-center gap-1.5 self-start text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
      >
        <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
        {t.back}
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-start text-headline text-night-ink">
            {richMessage(t.title, { number: <bdi dir="ltr" className="tnum">{order.number}</bdi> })}
          </h1>
          <p className="pt-1.5 text-[0.98rem] text-dusk-ink">
            {richMessage(t.placed, {
              name: <bdi>{order.customer.name}</bdi>,
              date: <LocalTime iso={order.placed_at} locale={locale} kind="dateTime" />,
            })}
          </p>
        </div>
        <VendorOrderBadges order={order} />
      </div>
    </div>
  );
}
