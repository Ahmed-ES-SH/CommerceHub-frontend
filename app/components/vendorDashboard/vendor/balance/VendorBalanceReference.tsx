import { richMessage } from "@/app/helpers/global/richMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  "Reference TR-2041": the reference is the CommerceHub team's own text, so it
  sits in its own isolate and reads left to right in Arabic too (build notes 9).
*/
export default function VendorBalanceReference({
  locale,
  reference,
  className,
}: {
  locale: Locale;
  reference: string;
  className?: string;
}) {
  const template = getTranslations(locale, "vendorBalance").payouts.reference;

  return <p className={className}>{richMessage(template, { reference: <bdi>{reference}</bdi> })}</p>;
}
