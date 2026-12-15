import { formatVendorFullDate } from "@/app/helpers/dashboard/formatVendorDates";
import type { Locale } from "@/app/lib/global/locales";

/* The day somebody signed up. It is isolated, because the file preview reads left to right in Arabic too. */
export default function VendorSubscriberDate({ iso, locale }: { iso: string; locale: Locale }) {
  return (
    <time dateTime={iso} dir="auto" className="tnum whitespace-nowrap">
      {formatVendorFullDate(iso, locale)}
    </time>
  );
}
