import { CircleAlert } from "lucide-react";
import Link from "next/link";
import VendorOverviewNumbersPart from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersPart";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { VendorLowStock } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  "Low stock" (build notes 04): the products that run out first. "See all"
  opens the products page, whose rows mark low and sold out stock.
*/
export default function VendorOverviewLowStock({
  locale,
  products,
}: {
  locale: Locale;
  products: VendorLowStock[];
}) {
  const t = getTranslations(locale, "vendorOverview").numbers.lowStock;
  // The products page's own word for it.
  const { soldOut } = getTranslations(locale, "vendorProducts").stock;

  if (products.length === 0) {
    return (
      <VendorOverviewNumbersPart title={t.title}>
        <p className="text-[0.95rem] text-dusk-ink">{t.none}</p>
      </VendorOverviewNumbersPart>
    );
  }

  return (
    <VendorOverviewNumbersPart title={t.title}>
      <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[0.95rem]">
        {products.map((product) => (
          <li key={product.product_id} className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 font-semibold break-words text-night-ink">
              {product.variant_title === null ? (
                <bdi>{product.name}</bdi>
              ) : (
                richMessage(t.option, {
                  name: <bdi>{product.name}</bdi>,
                  option: <bdi>{product.variant_title}</bdi>,
                })
              )}
            </span>
            {product.sold_out ? (
              <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-error-brick">
                <CircleAlert className="size-4" aria-hidden="true" focusable="false" />
                {soldOut}
              </span>
            ) : (
              <span className="tnum shrink-0 text-dusk-ink">
                {formatMessage(t.left, { count: formatNumber(product.available, locale) })}
              </span>
            )}
          </li>
        ))}
      </ul>
      <Link
        href={routes.vendor.products(locale)}
        className="inline-flex min-h-11 min-w-11 items-center self-start text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
      >
        {t.seeAll}
      </Link>
    </VendorOverviewNumbersPart>
  );
}
