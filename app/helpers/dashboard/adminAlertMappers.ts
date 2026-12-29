import { toAdminStoreSummary, toOrderAlert } from "@/app/helpers/dashboard/adminOrderMappers";
import type { ApiAdminAlertList, ApiAdminAlertRow } from "@/app/lib/dashboard/adminAlertSchemas";
import type { AdminAlertRow, AdminAlertsList } from "@/app/lib/dashboard/adminTypes";

/* How the admin's alert list maps onto adminTypes.ts. */

export function toAdminAlertRow(record: ApiAdminAlertRow): AdminAlertRow {
  return {
    ...toOrderAlert(record),
    store: record.store && toAdminStoreSummary(record.store),
    customer_name: record.customer_name,
    amount_cents: record.amount_cents,
    order_total_cents: record.order_total_cents,
    late_by_minutes: record.late_by_minutes,
    payment_status: record.payment_status,
    is_refund_stopped: record.is_refund_stopped,
    is_note_hidden: record.is_note_hidden,
  };
}

export function toAdminAlertsList({ data, meta }: ApiAdminAlertList): AdminAlertsList {
  const { counts, type_counts, filter_stores, most_urgent, ...page } = meta;
  return {
    data: data.map(toAdminAlertRow),
    meta: page,
    counts,
    type_counts,
    filter_stores,
    most_urgent: most_urgent && toAdminAlertRow(most_urgent),
  };
}
