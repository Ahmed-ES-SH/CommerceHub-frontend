import { adminAlertIcons } from "@/app/helpers/dashboard/adminAlertIcons";
import { alertOrderHref } from "@/app/helpers/dashboard/adminAlertHref";
import { adminAlertNeedsAction } from "@/app/helpers/dashboard/adminAlertNeedsAction";
import { adminAlertText } from "@/app/helpers/dashboard/adminAlertText";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import AdminOrderLink from "@/app/components/adminDashboard/shared/AdminOrderLink";
import AlertResolution from "@/app/components/adminDashboard/admin/alerts/AlertResolution";
import LocalTime from "@/app/components/global/LocalTime";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { TONE_CLASS } from "@/app/components/global/StatusBadge";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";
import Link from "next/link";

type Props = {
  alert: AdminAlert;
  locale: Locale;
  scenario: string;
  onResolve: (alert: AdminAlert) => void;
};

/* One alert: its kind, plain sentence and linked facts, with its actions at the inline end. */
export default function AlertCard({ alert, locale, scenario, onResolve }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const Icon = adminAlertIcons[alert.type];
  const text = adminAlertText(alert, t, locale);
  const open = alert.state === "open";
  const needsAction = adminAlertNeedsAction(alert);
  const order = alert.order_number;
  const resolveLabel = formatMessage(order ? t.resolveNamed : t.resolveNamedNoOrder, {
    type: t.titles[alert.type],
    order: order ?? "",
  });

  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 py-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-x-4">
      <Icon
        className={cn(
          "mt-0.5 size-5 flex-none sm:mt-0",
          open && needsAction ? "text-error-brick" : "text-dusk-ink",
        )}
        aria-hidden="true"
        focusable="false"
      />
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <h3 className="text-[1rem] leading-snug font-bold">{t.titles[alert.type]}</h3>
          {open && (
            <span
              className={cn(
                "inline-flex h-6 items-center rounded-full border px-2.5 text-[0.75rem] font-bold whitespace-nowrap",
                needsAction ? TONE_CLASS.attention : TONE_CLASS.muted,
              )}
            >
              {needsAction ? t.needsAction : t.forInfo}
            </span>
          )}
          {text && (
            <p className="line-clamp-1 min-w-0 flex-1 text-[0.92rem] leading-snug text-dusk-ink max-sm:basis-full">
              {text}
            </p>
          )}
        </div>
        <ul className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[0.85rem] text-dusk-ink">
          <li>
            <Link
              href={withScenario(routes.admin.store(locale, alert.store.id), scenario)}
              className="-my-2.5 inline-flex min-h-11 items-center font-semibold text-night-ink hover:underline"
            >
              <bdi>{alert.store.name}</bdi>
            </Link>
          </li>
          <li>
            {order ? (
              <AdminOrderLink
                locale={locale}
                number={order}
                scenario={scenario}
                className="-my-2.5 text-[0.85rem] whitespace-nowrap"
              />
            ) : (
              t.noOrder
            )}
          </li>
          <li>
            <LocalTime iso={alert.created_at} locale={locale} kind="dateTime" />
          </li>
        </ul>
        {alert.state === "resolved" && (
          <AlertResolution alert={alert} locale={locale} byYou={false} className="mt-0.5" />
        )}
      </div>
      {(order || open) && (
        <div className="col-start-2 flex flex-wrap items-center gap-2 sm:col-start-auto sm:flex-none">
          {order && (
            <PillLink
              variant="lineSmall"
              className="min-h-11"
              href={alertOrderHref(locale, order, scenario)}
            >
              {t.openOrder}
              <span className="sr-only"> {order}</span>
            </PillLink>
          )}
          {open && (
            <PillButton
              variant="lineSmall"
              className="min-h-11"
              aria-label={resolveLabel}
              onClick={() => onResolve(alert)}
            >
              {t.confirmResolve}
            </PillButton>
          )}
        </div>
      )}
    </li>
  );
}
