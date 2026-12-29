import Link from "next/link";
import AdminOrderLink from "@/app/components/adminDashboard/shared/AdminOrderLink";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import LocalTime from "@/app/components/global/LocalTime";
import { adminAlertIcons } from "@/app/helpers/dashboard/adminAlertIcons";
import { adminAlertText } from "@/app/helpers/dashboard/adminAlertText";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAlertRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/* One of the three most important open alerts: its type icon, sentence, store, order and date. */
export default function AdminOverviewAlertRow({ locale, alert }: { locale: Locale; alert: AdminAlertRow }) {
  const t = getTranslations(locale, "adminFrame").alertsPage;
  const Icon = adminAlertIcons[alert.type];
  const text = adminAlertText(alert, t, locale) ?? t.titles[alert.type];
  const { order_number: order, store } = alert;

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
            {store && (
              <>
                <Link
                  href={routes.admin.store(locale, store.id)}
                  className="-my-1.5 inline-flex min-h-11 min-w-0 items-center gap-2 font-semibold text-night-ink hover:underline"
                >
                  <AdminStoreTile store={store} size={32} className="size-8" />
                  <span className="min-w-0 wrap-anywhere">
                    <bdi>{store.name}</bdi>
                  </span>
                </Link>
                <span aria-hidden="true">·</span>
              </>
            )}
            {order ? (
              <AdminOrderLink
                href={routes.admin.order(locale, order)}
                number={order}
                className="-my-2.5 text-[0.84rem] whitespace-nowrap"
              />
            ) : (
              <span>{t.noOrder}</span>
            )}
            <span aria-hidden="true">·</span>
            <LocalTime iso={alert.created_at} locale={locale} kind="date" />
          </div>
        </div>
      </div>
    </li>
  );
}
