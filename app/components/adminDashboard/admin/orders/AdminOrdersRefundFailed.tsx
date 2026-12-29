import { CircleAlert } from "lucide-react";
import Link from "next/link";
import AdminOrderLink from "@/app/components/adminDashboard/shared/AdminOrderLink";
import AdminOrderPhoto from "@/app/components/adminDashboard/shared/AdminOrderPhoto";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/shared/AdminOrderStoreLabel";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import PillLink from "@/app/components/global/PillLink";
import { alertsHref } from "@/app/helpers/dashboard/adminAlertHref";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminFailedRefund } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { PaymentStatus } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";
import type { Messages } from "@/app/lib/global/translations";

/*
  The alert stays open while the request to Stripe keeps failing (the refund may
  still have been made) and after a later request worked.
*/
function refundSentence(status: PaymentStatus, t: Messages["adminOrders"]["refundFailed"]): string {
  if (status === "refund_failed") return t.stillOwed;
  return status === "refunded" ? t.refundedSince : t.requestFailing;
}

/* The refund that has waited longest and still needs a person, kept to one dense row above the list. */
export default function AdminOrdersRefundFailed({
  locale,
  refund,
  openCount,
}: {
  locale: Locale;
  refund: AdminFailedRefund;
  openCount: number;
}) {
  const t = getTranslations(locale, "adminOrders").refundFailed;
  const href = routes.admin.order(locale, refund.order_number);

  return (
    <section
      aria-labelledby="orders-refund-title"
      className="focus-on-dark rounded-[14px] bg-night-ink p-5 text-canvas-white max-sm:p-4"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 max-sm:grid max-sm:grid-cols-[auto_minmax(0,1fr)] max-sm:items-start max-sm:gap-x-3 max-sm:gap-y-2">
        <AdminOrderPhoto product={refund.first_item} size="compact" decorative />
        <div className="flex min-w-0 flex-col gap-1 sm:contents">
          <h2 id="orders-refund-title" className="flex items-center gap-2 text-[1.15rem] leading-tight font-bold whitespace-nowrap">
            <CircleAlert className="size-5 flex-none text-marigold" aria-hidden="true" focusable="false" />
            {t.title}
          </h2>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:contents">
            <AdminOrderLink href={href} number={refund.order_number} onDark className="min-h-0 text-[0.95rem]" />
            {refund.amount_cents !== null && (
              <Money
                cents={refund.amount_cents}
                locale={locale}
                className="tnum text-[1.05rem] font-bold whitespace-nowrap"
              />
            )}
          </div>
        </div>
        <p className="min-w-0 text-[0.9rem] text-ink-light max-sm:col-span-2">
          {richMessage(refundSentence(refund.payment_status, t), { customer: <bdi>{refund.customer_name}</bdi> })}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.84rem] max-sm:col-span-2 max-sm:w-full">
          <AdminOrderStoreLabel store={refund.store} size={24} />
          <LocalTime iso={refund.alerted_at} locale={locale} kind="dateTime" className="text-ink-haze" />
          {openCount > 1 && (
            <Link
              href={alertsHref(locale, { type: "refund_failed" })}
              className="ms-auto inline-flex min-h-11 items-center font-semibold text-canvas-white underline underline-offset-4 hover:text-marigold"
            >
              {formatMessage(t.seeAll, { count: formatNumber(openCount, locale) })}
            </Link>
          )}
        </div>
        <PillLink
          href={href}
          variant="accent"
          className="ms-auto shrink-0 max-sm:col-span-2 max-sm:w-full max-sm:justify-center"
        >
          {t.open}
        </PillLink>
      </div>
    </section>
  );
}
