"use client";

import Money from "@/app/components/global/Money";
import VendorCouponTotalValue from "@/app/components/vendorDashboard/shared/VendorCouponTotalValue";
import { useCouponTotalLines } from "@/app/hooks/dashboard/useCouponTotalLines";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponCartExample } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Both receipts in one table, for phones (build notes 20, Mobile). */
export default function CouponFormReceiptsTable({
  locale,
  example,
}: {
  locale: Locale;
  example: CouponCartExample;
}) {
  const t = useTranslation("couponForm.example");
  const lines = useCouponTotalLines();
  const receipts = [example.without, example.with];
  const label = "py-2 pe-2 text-start font-normal text-dusk-ink";
  const amount = "tnum py-2 ps-2 text-end font-semibold";

  return (
    <div className="rounded-xl bg-canvas-white p-3.5 text-[0.88rem] text-night-ink sm:hidden">
      <table className="w-full border-collapse">
        <caption className="sr-only">{t.caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={label}>
              <span className="sr-only">{t.line}</span>
            </th>
            <th scope="col" className="py-2 ps-2 text-end font-bold">{t.withoutShort}</th>
            <th scope="col" className="py-2 ps-2 text-end font-bold">{t.withShort}</th>
          </tr>
        </thead>
        <tbody>
          {lines.map(({ line, label: name }) => (
            <tr key={line}>
              <th scope="row" className={label}>{name}</th>
              {receipts.map(({ totals }, index) => (
                <td key={index} className={amount}>
                  <VendorCouponTotalValue locale={locale} totals={totals} line={line} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-night-ink">
            <th scope="row" className="py-2.5 pe-2 text-start font-bold">{t.customerPays}</th>
            {receipts.map(({ totals }, index) => (
              <td key={index} className="tnum py-2.5 ps-2 text-end font-extrabold">
                <Money cents={totals.grand_total_cents} locale={locale} />
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
