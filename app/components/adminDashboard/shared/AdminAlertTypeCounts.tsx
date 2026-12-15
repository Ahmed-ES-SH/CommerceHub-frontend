import { adminAlertIcons } from "@/app/helpers/dashboard/adminAlertIcons";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const KINDS: readonly AdminAlert["type"][] = [
  "refund_failed",
  "auto_refund_order_not_payable",
  "auto_refund_amount_mismatch",
  "webhook_processing_failed",
];

type Props = {
  locale: Locale;
  titles: Record<AdminAlert["type"], string>;
  counts: Record<AdminAlert["type"], number>;
  /** The four rows become columns. */
  wide?: boolean;
};

/* How many alerts of each kind are open. */
export default function AdminAlertTypeCounts({ locale, titles, counts, wide = false }: Props) {
  return (
    <ul className={cn("grid gap-x-6 divide-y divide-night-ink/15", wide && "lg:grid-cols-4 lg:divide-y-0")}>
      {KINDS.map((type) => {
        const Icon = adminAlertIcons[type];
        return (
          <li
            key={type}
            className={cn("flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0", wide && "lg:py-0")}
          >
            <span className="inline-flex items-center gap-2.5 text-[0.95rem] font-semibold">
              <Icon className="size-5 flex-none" aria-hidden="true" focusable="false" />
              {titles[type]}
            </span>
            <span className="tnum text-[1.05rem] font-bold">{formatNumber(counts[type], locale)}</span>
          </li>
        );
      })}
    </ul>
  );
}
