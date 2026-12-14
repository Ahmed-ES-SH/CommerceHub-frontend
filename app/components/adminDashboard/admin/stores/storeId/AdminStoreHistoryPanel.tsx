import { CirclePause, CircleX, Clock, RotateCcw, Send, Store, Undo2, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import AdminStoreActor from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreActor";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import LocalTime from "@/app/components/global/LocalTime";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails, AdminStoreHistory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const ICONS: Record<AdminStoreHistory["action"], { icon: LucideIcon; className?: string }> = {
  submitted: { icon: Send, className: "rtl:-scale-x-100" },
  resubmitted: { icon: Undo2, className: "rtl:-scale-x-100" },
  approved: { icon: Store },
  rejected: { icon: CircleX, className: "text-error-brick" },
  suspended: { icon: CirclePause, className: "text-error-brick" },
  reactivated: { icon: RotateCcw, className: "rtl:-scale-x-100" },
};

/*
  Every saved status change, newest first, with its reason as the admin
  wrote it. "Waiting for your decision" leads a waiting store's list; it is
  not a saved change.
*/
export default function AdminStoreHistoryPanel({
  locale,
  store,
}: {
  locale: Locale;
  store: AdminStoreDetails;
}) {
  const t = useTranslation("adminStores.details.history");

  return (
    <AdminStorePanel
      id="store-history-title"
      title={t.title}
      className="border border-kerb-line bg-canvas-white lg:col-span-3"
    >
      <ol className="flex flex-col gap-5">
        {store.status === "pending" && (
          <HistoryRow
            icon={<Clock className="size-5" aria-hidden="true" focusable="false" />}
            iconClassName="bg-night-ink text-canvas-white"
            title={t.waiting}
            when={t.now}
          />
        )}
        {store.status_history.map((entry) => {
          const { icon: Icon, className } = ICONS[entry.action];
          return (
            <HistoryRow
              key={entry.id}
              icon={<Icon className={cn("size-5", className)} aria-hidden="true" focusable="false" />}
              iconClassName="border border-kerb-line bg-pavement text-night-ink"
              title={t[entry.action]}
              when={<LocalTime iso={entry.at} locale={locale} kind="dateTime" />}
            >
              <p className="text-[0.86rem] text-dusk-ink">
                <AdminStoreActor name={entry.actor} />
              </p>
              {entry.reason && (
                <p
                  dir="auto"
                  className="mt-2 rounded-lg bg-pavement px-3.5 py-2.5 text-[0.9rem] whitespace-pre-line wrap-anywhere text-night-ink"
                >
                  {entry.reason}
                </p>
              )}
            </HistoryRow>
          );
        })}
      </ol>
    </AdminStorePanel>
  );
}

function HistoryRow({
  icon,
  iconClassName,
  title,
  when,
  children,
}: {
  icon: ReactNode;
  iconClassName: string;
  title: string;
  when: ReactNode;
  children?: ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className={cn("grid size-10 flex-none place-items-center rounded-full", iconClassName)}>{icon}</span>
      <div className="min-w-0 flex-1 pt-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <p className="text-[0.98rem] font-bold text-night-ink">{title}</p>
          <span className="text-[0.86rem] text-dusk-ink">{when}</span>
        </div>
        {children}
      </div>
    </li>
  );
}
