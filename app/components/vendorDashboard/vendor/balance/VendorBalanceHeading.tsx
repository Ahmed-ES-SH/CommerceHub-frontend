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
    <div className="flex flex-col gap-1.5">
      <h1 className="text-headline text-night-ink">{t.title}</h1>
      <p className="text-[0.98rem] text-dusk-ink">
        {before}
        <bdi>{storeName}</bdi>
        {after}
      </p>
    </div>
  );
}
