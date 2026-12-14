import EmptyPanel from "@/app/components/global/EmptyPanel";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* A store that has sold nothing yet: no panels and no filters, only this (build notes 7). */
export default function VendorOrdersEmpty({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorOrders").empty;
  return <EmptyPanel title={t.title} body={t.body} />;
}
