import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceSentence from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceSentence";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorBalanceSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

type ExampleSale = NonNullable<VendorBalanceSummary["example_sale"]>;

/*
  "How one sale becomes your share" (build notes 9): a compact worked example
  for a store with no sales yet. It carries the "Example" badge and no order
  to open, so it shows only the order total, the fee with its note, and the
  seller's share.
*/
export default function VendorBalanceExample({
  locale,
  sale,
}: {
  locale: Locale;
  sale: ExampleSale;
}) {
  const t = getTranslations(locale, "vendorBalance").example;
  const row = "flex items-start justify-between gap-4 text-[1rem]";

  return (
    <section
      aria-labelledby="balance-example"
      className="flex max-w-xl flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="balance-example" className="text-[1.35rem] font-bold text-night-ink">
          {t.title}
        </h2>
        <span className="inline-flex min-h-8 items-center rounded-full border border-dusk-ink px-3 text-[0.82rem] font-semibold text-dusk-ink">
          {t.badge}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <p className={row}>
          <span className="text-dusk-ink">{t.orderTotal}</span>
          <VendorBalanceAmount
            cents={sale.order_total_cents}
            locale={locale}
            className="tnum font-semibold text-night-ink"
          />
        </p>
        <div className={row}>
          <div>
            <p className="text-dusk-ink">{t.fee}</p>
            <p className="text-[0.84rem] text-dusk-ink">
              <VendorBalanceSentence template={t.feeNote} cents={sale.fee_base_cents} locale={locale} />
            </p>
          </div>
          <VendorBalanceAmount
            cents={-sale.platform_fee_cents}
            locale={locale}
            className="tnum shrink-0 font-semibold text-night-ink"
          />
        </div>
        <p className="flex items-center justify-between gap-3 border-t-2 border-night-ink pt-3">
          <span className="text-[1.05rem] font-bold text-night-ink">{t.share}</span>
          <VendorBalanceAmount
            cents={sale.share_cents}
            locale={locale}
            className="tnum font-heading text-[1.7rem] leading-none font-extrabold text-night-ink sm:text-[2rem]"
          />
        </p>
      </div>
    </section>
  );
}
