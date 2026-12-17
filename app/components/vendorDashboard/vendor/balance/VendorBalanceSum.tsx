import VendorBalanceTerm from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceTerm";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorBalanceSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  "How it adds up" (build notes 9): what customers paid, minus the fee, minus
  the payouts, is the balance. Every figure comes ready from the API; the page
  only lays them out. The panel title and the phone summary sit around it.
*/
export default function VendorBalanceSum({
  locale,
  totals,
}: {
  locale: Locale;
  totals: VendorBalanceSummary["totals"];
}) {
  const t = getTranslations(locale, "vendorBalance").sum;
  const operator =
    "hidden px-1 pt-3 font-heading text-[1.5rem] leading-none font-extrabold text-dusk-ink xl:block";

  return (
    <div className="flex flex-col divide-y divide-kerb-line xl:flex-row xl:items-start xl:divide-y-0">
      <VendorBalanceTerm
        locale={locale}
        cents={totals.customers_paid_cents}
        label={t.customersPaid.label}
        note={formatPlural(t.customersPaid.note, totals.orders_count, locale)}
      />
      <span aria-hidden="true" className={operator}>
        −
      </span>
      <VendorBalanceTerm
        locale={locale}
        cents={totals.platform_fee_cents}
        label={t.fee.label}
        note={t.fee.note}
        spokenSign={t.minus}
        symbol="−"
      />
      <span aria-hidden="true" className={operator}>
        −
      </span>
      <VendorBalanceTerm
        locale={locale}
        cents={totals.paid_out_cents}
        label={t.paidOut.label}
        note={formatPlural(t.paidOut.note, totals.payouts_count, locale)}
        spokenSign={t.minus}
        symbol="−"
      />
      <span aria-hidden="true" className={operator}>
        =
      </span>
      <VendorBalanceTerm
        locale={locale}
        cents={totals.balance_cents}
        label={t.balance.label}
        note={t.balance.note}
        spokenSign={t.equals}
        symbol="="
        total
      />
    </div>
  );
}
