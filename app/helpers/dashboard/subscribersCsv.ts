import type { SubscriberFileRow } from "@/app/lib/dashboard/subscriberTypes";

/** Excel reads the file as UTF-8 only when it starts with this mark. */
const BYTE_ORDER_MARK = "\uFEFF";
const LINE_END = "\r\n";

/** English in both languages, so email tools recognize them (build notes 21). */
const columns = ["email", "subscribed_at", "unsubscribe_url"] as const satisfies readonly (keyof SubscriberFileRow)[];

/**
  One field. A spreadsheet runs a value that starts like a formula, and a
  stranger typed the email, so an apostrophe in front makes it plain text.
*/
function csvField(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

export function subscribersCsv(rows: SubscriberFileRow[]): string {
  const lines = [
    columns.join(","),
    ...rows.map((row) => columns.map((column) => csvField(row[column])).join(",")),
  ];
  return BYTE_ORDER_MARK + lines.join(LINE_END) + LINE_END;
}

/** "copper-kettle-subscribers-2026-12-12.csv", with the seller's own day. */
export function subscribersFileName(storeSlug: string, today: Date): string {
  const twoDigits = (value: number) => String(value).padStart(2, "0");
  const day = [today.getFullYear(), twoDigits(today.getMonth() + 1), twoDigits(today.getDate())];
  return `${storeSlug}-subscribers-${day.join("-")}.csv`;
}
