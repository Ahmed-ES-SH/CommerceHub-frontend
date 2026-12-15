import { TriangleAlert } from "lucide-react";
import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import Money from "@/app/components/global/Money";
import { alertOrderHref } from "@/app/helpers/dashboard/adminAlertHref";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminOverviewAlerts } from "@/app/lib/dashboard/adminOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  alert: NonNullable<AdminOverviewAlerts["most_urgent"]>;
  scenario: string;
};

/* The refund that failed first: who is owed what, for which order. */
export default function AdminOverviewUrgent({ locale, alert, scenario }: Props) {
  const t = getTranslations(locale, "adminOverview").alerts;

  return (
    <div className="flex flex-col gap-3.5 rounded-xl border border-kerb-line bg-canvas-white p-5 max-sm:p-4">
      <div className="flex items-center gap-3">
        <span className="grid size-10 flex-none place-items-center rounded-full bg-error-brick text-canvas-white">
          <TriangleAlert className="size-5" aria-hidden="true" focusable="false" />
        </span>
        <h3 className="font-bold text-error-brick">{t.mostUrgent}</h3>
      </div>
      <p className="text-[0.96rem] font-semibold">
        <UrgentText locale={locale} alert={alert} scenario={scenario} />
      </p>
      <div className="flex items-center gap-2.5">
        <AdminStoreTile store={alert.store} className="size-8 text-[0.78rem] font-extrabold" />
        <span className="min-w-0 text-[0.92rem] font-bold wrap-anywhere">
          <bdi>{alert.store.name}</bdi>
        </span>
      </div>
    </div>
  );
}

/* With a value missing, only the title of the alert is left (build notes 10). */
function UrgentText({ locale, alert, scenario }: Props) {
  const { order_number: order, amount_cents: amount } = alert;
  if (order === null || amount === null) {
    return getTranslations(locale, "adminFrame").alertsPage.titles.refund_failed;
  }
  return richMessage(getTranslations(locale, "adminOverview").alerts.stillOwed, {
    customer: <bdi>{alert.customer_name}</bdi>,
    amount: <Money cents={amount} locale={locale} />,
    order: (
      // The padding makes the link 44px tall without moving the lines of the text.
      <Link
        href={alertOrderHref(locale, order, scenario)}
        className="-my-3 inline-block py-3 text-awning-cobalt underline underline-offset-4"
      >
        <bdi dir="ltr">{order}</bdi>
      </Link>
    ),
  });
}
