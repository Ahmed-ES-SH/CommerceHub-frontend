import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";

/*
  A translated sentence with one amount in it ("Available: {amount}"). The
  amount sits in its own left-to-right island, so a minus sign or the "US$"
  of Arabic prices never jumps to the other end of the sentence.
*/
export default function VendorBalanceSentence({
  template,
  cents,
  locale,
}: {
  template: string;
  cents: number;
  locale: Locale;
}) {
  return <>{richMessage(template, { amount: <VendorBalanceAmount cents={cents} locale={locale} /> })}</>;
}
