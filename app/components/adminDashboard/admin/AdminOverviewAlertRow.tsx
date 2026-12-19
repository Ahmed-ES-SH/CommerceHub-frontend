import { adminAlertIcons } from "@/app/helpers/dashboard/adminAlertIcons";
import { adminAlertText } from "@/app/helpers/dashboard/adminAlertText";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import LocalTime from "@/app/components/global/LocalTime";
import { cn } from "@/app/lib/global/utils";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminOverviewAlert } from "@/app/lib/dashboard/adminOverviewTypes";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* One of the three most important open alerts: its type icon, sentence, store and date. */
export default function AdminOverviewAlertRow({ locale, alert }: { locale: Locale; alert: AdminOverviewAlert }) {
  const t = getTranslations(locale, "adminFrame").alertsPage;
  const Icon = adminAlertIcons[alert.type];
  const text = adminAlertText(alertForText(alert), t, locale) ?? t.titles[alert.type];

  const urgent = alert.type === "refund_failed";

  return (
    <li className="py-3 first:pt-0 last:pb-0">
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "mt-0.5 grid size-6 flex-none place-items-center rounded-full border border-kerb-line bg-canvas-white",
            urgent ? "text-error-brick" : "text-night-ink",
          )}
        >
          <Icon className="size-3.5" aria-hidden="true" focusable="false" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <p className="text-[0.93rem] leading-snug font-semibold wrap-anywhere text-night-ink">{text}</p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.84rem] text-dusk-ink">
            <AdminStoreTile store={alert.store} size={32} className="size-8" />
            <span className="min-w-0 font-semibold wrap-anywhere text-night-ink">
              <bdi>{alert.store.name}</bdi>
            </span>
            <span aria-hidden="true">·</span>
            <LocalTime iso={alert.created_at} locale={locale} kind="date" />
          </div>
        </div>
      </div>
    </li>
  );
}

function alertForText(alert: AdminOverviewAlert): AdminAlert {
  return {
    ...alert,
    customer: { id: "", name: alert.customer_name, email: "" },
  };
}
