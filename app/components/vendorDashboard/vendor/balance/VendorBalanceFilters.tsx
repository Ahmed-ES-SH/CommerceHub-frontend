import Link from "next/link";
import { balanceHref } from "@/app/helpers/dashboard/vendorBalanceView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { vendorLedgerTypes, type VendorLedgerType } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const FILTERS: (VendorLedgerType | null)[] = [null, ...vendorLedgerTypes];

/*
  The four filters of the history (build notes 9). They are links, so a
  filter is an address that can be shared, and a new filter goes back to
  page 1. The row scrolls on its own on a phone; the page never does.
*/
export default function VendorBalanceFilters({
  locale,
  type,
  scenario,
}: {
  locale: Locale;
  type: VendorLedgerType | null;
  scenario: string;
}) {
  const t = getTranslations(locale, "vendorBalance").history.filters;

  return (
    <nav aria-label={t.label} className="-mx-1 min-w-0 overflow-x-auto px-1 py-1">
      <ul className="flex w-max gap-2.5">
        {FILTERS.map((filter) => (
          <li key={filter ?? "all"}>
            <Link
              href={balanceHref(locale, { type: filter }, scenario)}
              aria-current={filter === type ? "page" : undefined}
              className={cn(
                "inline-flex h-11 items-center rounded-full border-[1.5px] px-4 text-[0.92rem] font-semibold whitespace-nowrap transition-colors duration-150",
                filter === type
                  ? "border-night-ink bg-night-ink text-canvas-white"
                  : "border-kerb-line text-night-ink hover:border-night-ink",
              )}
            >
              {t[filter ?? "all"]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
