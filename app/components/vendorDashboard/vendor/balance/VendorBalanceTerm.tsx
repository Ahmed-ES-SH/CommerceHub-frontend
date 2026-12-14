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
        total ? "rounded-xl bg-pavement p-4 xl:p-5" : "py-3 xl:p-4",
      )}
    >
      <div className="flex flex-col gap-0.5">
        <p className="text-[0.98rem] font-bold text-night-ink">
          {spokenSign && <span className="sr-only">{spokenSign} </span>}
          {symbol && (
            <span aria-hidden="true" className="me-2 text-dusk-ink xl:hidden">
              {symbol}
            </span>
          )}
          {label}
        </p>
        <p className="text-[0.86rem] text-dusk-ink">{note}</p>
      </div>
      <VendorBalanceAmount
        cents={cents}
        locale={locale}
        className={cn(
          "tnum font-heading leading-none font-extrabold whitespace-nowrap text-night-ink",
          total ? "text-[1.6rem] xl:text-[2.2rem]" : "text-[1.4rem] xl:text-[2rem]",
        )}
      />
    </div>
  );
}
