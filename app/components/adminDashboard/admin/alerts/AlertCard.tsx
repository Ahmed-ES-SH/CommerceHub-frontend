import { ArrowRight } from "lucide-react";
import AlertResolution from "@/app/components/adminDashboard/admin/alerts/AlertResolution";
import LocalTime from "@/app/components/global/LocalTime";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { adminAlertIcons } from "@/app/helpers/dashboard/adminAlertIcons";
import { alertOrderHref } from "@/app/helpers/dashboard/adminAlertHref";
import { adminAlertText } from "@/app/helpers/dashboard/adminAlertText";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  alert: AdminAlert;
  locale: Locale;
  scenario: string;
  onResolve: (alert: AdminAlert) => void;
};

/* One alert: what happened, where, when, and either its two actions or how it was resolved. */
export default function AlertCard({ alert, locale, scenario, onResolve }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const Icon = adminAlertIcons[alert.type];
  const text = adminAlertText(alert, t, locale);

  return (
    <li className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
      <Icon className="mt-1 size-6 flex-none" aria-hidden="true" focusable="false" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="text-[1.05rem] font-bold">{t.titles[alert.type]}</h3>
        {text && <p className="text-dusk-ink">{text}</p>}
        <p className="text-[0.92rem] text-dusk-ink">
          <bdi>{alert.store.name}</bdi>
          {" · "}
          {alert.order_number ? <bdi dir="ltr">{alert.order_number}</bdi> : t.noOrder}
          {" · "}
          <LocalTime iso={alert.created_at} locale={locale} kind="dateTime" />
        </p>
        {alert.state === "resolved" && <AlertResolution alert={alert} locale={locale} byYou={false} />}
        <div className="mt-2 flex flex-wrap gap-3">
          {alert.order_number && (
            <PillLink
              variant="lineSmall"
              className="min-h-11"
              href={alertOrderHref(locale, alert.order_number, scenario)}
            >
              {t.openOrder}
              <ArrowRight className="ms-2 inline size-4 rtl:-scale-x-100" aria-hidden="true" focusable="false" />
            </PillLink>
          )}
          {alert.state === "open" && (
            <PillButton variant="lineSmall" className="min-h-11" onClick={() => onResolve(alert)}>
              {t.resolve}
            </PillButton>
          )}
        </div>
      </div>
    </li>
  );
}
