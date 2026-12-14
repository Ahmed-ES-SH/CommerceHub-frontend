import EmptyPanel from "@/app/components/global/EmptyPanel";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  A store with no sales yet, and a store still waiting for review (build
  notes 9): the bar, the sum, the payouts and the history have nothing to
  show, so one panel says when the first share appears.
*/
export default function VendorBalanceNewStore({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "vendorBalance").newStore;

  return <EmptyPanel title={t.title} body={t.body} />;
}
