import Money from "@/app/components/global/Money";
import type { Locale } from "@/app/lib/global/locales";

/*
  An amount with its sign in front of the number in both languages (build
  notes 9). Money keeps "108.74 US$" whole in Arabic; the plus sign of an
  incoming amount joins it inside the same left-to-right island.
*/
export default function VendorBalanceAmount({
  cents,
  locale,
  showPlus = false,
  className,
}: {
  cents: number;
  locale: Locale;
  showPlus?: boolean;
  className?: string;
}) {
  return (
    <bdi dir="ltr" className={className}>
      {showPlus && cents > 0 ? "+" : ""}
      <Money cents={cents} locale={locale} />
    </bdi>
  );
}
