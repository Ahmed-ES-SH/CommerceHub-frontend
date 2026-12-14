import { Receipt } from "lucide-react";
import Link from "next/link";
import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceSentence from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceSentence";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorBalanceSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type ExampleSale = NonNullable<VendorBalanceSummary["example_sale"]>;

/*
  "How one sale becomes your share" (build notes 9): the order total, the
  platform fee and what is left. A store with sales shows one of its own
  orders; a new store has none, so the same numbers carry the word "Example"
  and no order to open.
*/
export default function VendorBalanceExample({
  locale,
  sale,
  isExample,
}: {
  locale: Locale;
  sale: ExampleSale;
  isExample: boolean;
}) {
  const t = getTranslations(locale, "vendorBalance").example;
  const row = "flex items-start justify-between gap-4 text-[1rem]";

  return (
    <section
      aria-labelledby="balance-example"
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="balance-example" className="text-[1.35rem] font-bold text-night-ink">
          {t.title}
        </h2>
        {isExample && (
          <span className="inline-flex min-h-8 items-center rounded-full border border-dusk-ink px-3 text-[0.82rem] font-semibold text-dusk-ink">
            {t.badge}
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-lg bg-pavement-deep text-night-ink"
        >
          <Receipt className="size-6" />
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          {!isExample && (
            <Link
              href={routes.vendor.order(locale, sale.order_number)}
              className="tnum inline-flex min-h-11 items-center font-heading text-[1.1rem] font-extrabold text-night-ink hover:text-awning-cobalt"
            >
              <bdi>{formatMessage(t.order, { number: sale.order_number })}</bdi>
            </Link>
          )}
          <p className="text-[0.9rem] text-dusk-ink">
            {sale.items.map((item, index) => (
              <span key={item.name}>
                {index > 0 && ", "}
                {formatNumber(item.qty, locale)} × <bdi>{item.name}</bdi>
              </span>
            ))}
          </p>
        </div>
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
            className="tnum font-heading text-[1.9rem] leading-none font-extrabold text-night-ink sm:text-[2.2rem]"
          />
        </p>
      </div>
    </section>
  );
}
