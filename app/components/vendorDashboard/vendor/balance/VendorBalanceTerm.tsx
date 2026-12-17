import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  One of the four numbers that add up to the balance. On wide screens it
  stands as a column of the sum; on a phone it is a line of a receipt, the
  amount at the end. The sign in front is spoken as a word and drawn as a
  symbol, so the sum reads the same without seeing it.
*/
export default function VendorBalanceTerm({
  locale,
  cents,
  label,
  note,
  spokenSign,
  symbol,
  total = false,
}: {
  locale: Locale;
  cents: number;
  label: string;
  note: string;
  spokenSign?: string;
  symbol?: string;
  total?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-1 items-start justify-between gap-4 xl:flex-col-reverse xl:justify-end xl:gap-1",
        total ? "rounded-xl bg-pavement p-3" : "py-2.5 xl:p-3",
      )}
    >
      <div className="flex flex-col gap-0.5">
        <p className="text-[0.92rem] font-bold text-night-ink">
          {spokenSign && <span className="sr-only">{spokenSign} </span>}
          {symbol && (
            <span aria-hidden="true" className="me-2 text-dusk-ink xl:hidden">
              {symbol}
            </span>
          )}
          {label}
        </p>
        <p className="text-[0.84rem] text-dusk-ink">{note}</p>
      </div>
      <VendorBalanceAmount
        cents={cents}
        locale={locale}
        className="tnum font-heading text-[1.2rem] leading-none font-extrabold whitespace-nowrap text-night-ink xl:text-[1.5rem]"
      />
    </div>
  );
}
