import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The title of the Balance page (build notes 9). The store's name is the
  seller's own text, so it keeps its own direction inside the sentence.
*/
export default function VendorBalanceHeading({
  locale,
  storeName,
}: {
  locale: Locale;
  storeName: string;
}) {
  const t = getTranslations(locale, "vendorBalance").heading;
  const [before, after] = t.subtitle.split("{store}");

  return (
    <DashboardPageHeading
      title={t.title}
      description={
        <>
          {before}
          <bdi>{storeName}</bdi>
          {after}
        </>
      }
    />
  );
}
