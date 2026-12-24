import StatusBadge from "@/app/components/global/StatusBadge";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { FulfillmentStatus } from "@/app/lib/global/orderTypes";

/* The delivery badge of the admin's pages. A late one is marked by its colour, so it also says so in words. */
export default function AdminDeliveryBadge({
  locale,
  status,
  late,
}: {
  locale: Locale;
  status: FulfillmentStatus;
  /** The store hasn't started a paid order in time. */
  late: boolean;
}) {
  return (
    <>
      <StatusBadge kind="delivery" status={status} needsAction={late} />
      {late && <span className="sr-only">{getTranslations(locale, "status").lateDelivery}</span>}
    </>
  );
}
