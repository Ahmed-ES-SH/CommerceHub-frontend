import { formatMoney } from "@/app/helpers/global/formatMoney";
import type { Locale } from "@/app/lib/global/locales";

type MoneyProps = { cents: number; locale: Locale; className?: string };

/*
  An amount from formatMoney(), isolated left-to-right so Arabic pages keep
  "72.00 US$" intact instead of the bidi algorithm reordering it to
  "$US 72.00" (DESIGN.md, Arabic and Right-to-Left: Prices).
*/
export default function Money({ cents, locale, className }: MoneyProps) {
  return (
    <bdi dir="ltr" className={className}>
      {formatMoney(cents, locale)}
    </bdi>
  );
}
