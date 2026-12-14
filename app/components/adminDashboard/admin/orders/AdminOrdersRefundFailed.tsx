import { CircleAlert } from "lucide-react";
import Link from "next/link";
import AdminOrderPhoto from "@/app/components/adminDashboard/shared/AdminOrderPhoto";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/admin/orders/AdminOrderStoreLabel";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import PillLink from "@/app/components/global/PillLink";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminFailedRefund } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The refund that failed the longest time ago and still needs a person, the
  same one as "Most urgent" on the Alerts page (build notes 12).
*/
export default function AdminOrdersRefundFailed({
  locale,
  refund,
  openCount,
  scenario,
}: {
  locale: Locale;
  refund: AdminFailedRefund;
  openCount: number;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOrders").refundFailed;

  return (
    <section
      aria-labelledby="orders-refund-title"
      className="focus-on-dark flex min-w-0 flex-col justify-between gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 flex-none place-items-center rounded-full bg-error-brick">
            <CircleAlert className="size-[18px]" aria-hidden="true" focusable="false" />
          </span>
          <h2 id="orders-refund-title" className="text-headline">{t.title}</h2>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.92rem] text-ink-haze">
          <LocalTime iso={refund.alerted_at} locale={locale} kind="dateTime" />
          {openCount > 1 && (
            <Link
              href={withScenario(routes.admin.alerts(locale), scenario)}
              className="inline-flex min-h-11 items-center font-semibold text-canvas-white underline underline-offset-4 hover:text-marigold"
            >
              {formatMessage(t.seeAll, { count: formatNumber(openCount, locale) })}
            </Link>
          )}
        </div>
      </div>
      <div className="flex items-start gap-5 max-sm:flex-col">
        <AdminOrderPhoto product={refund.first_item} size="panel" />
        <div className="flex min-w-0 flex-1 flex-col gap-3 self-stretch">
          <p className="tnum text-[1.1rem] font-bold text-ink-light">
            <bdi dir="ltr">{refund.order_number}</bdi>
          </p>
          {refund.amount_cents !== null && (
            <p className="tnum font-heading text-[2.6rem] leading-none font-extrabold">
              <Money cents={refund.amount_cents} locale={locale} />
            </p>
          )}
          <p className="font-semibold text-ink-light">
            {richMessage(t.stillOwed, { customer: <bdi>{refund.customer_name}</bdi> })}
          </p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
            <AdminOrderStoreLabel store={refund.store} />
            <PillLink
              href={withScenario(routes.admin.order(locale, refund.order_number), scenario)}
              variant="accent"
            >
              {t.open}
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}
