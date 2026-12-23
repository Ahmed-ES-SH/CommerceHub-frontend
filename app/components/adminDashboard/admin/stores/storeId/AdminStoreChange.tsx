import AdminStoreActor from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreActor";
import LocalTime from "@/app/components/global/LocalTime";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminStoreHistory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* A sentence about one status change; its template may use {name}, {date} and {time}. */
export default function AdminStoreChange({
  locale,
  template,
  change,
}: {
  locale: Locale;
  template: string;
  change: AdminStoreHistory;
}) {
  return richMessage(template, {
    name: <AdminStoreActor actor={change.actor} />,
    date: <LocalTime iso={change.at} locale={locale} kind="date" />,
    time: <LocalTime iso={change.at} locale={locale} kind="time" />,
  });
}
