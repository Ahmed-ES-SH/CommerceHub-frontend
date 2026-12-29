import { CircleAlert } from "lucide-react";
import Link from "next/link";
import VendorOrderThumb from "@/app/components/vendorDashboard/shared/VendorOrderThumb";
import VendorOverviewNumbersPart from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersPart";
import { productsHref } from "@/app/helpers/dashboard/vendorProductsView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLowStock } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  "Low stock" (build notes 04): the products that run out first, sold-out ones
  too. A row opens its product. "See all" opens the products on sale, fewest
  units first: the low stock filter would hide the sold-out ones.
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
      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[0.95rem]">
        {products.map((product) => (
          <li key={product.product_id}>
            <Link
              href={routes.vendor.product(locale, product.product_id)}
              className="group flex min-h-11 items-center gap-3"
            >
              <VendorOrderThumb image={product.image} icon={product.icon} size="sm" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-semibold break-words text-night-ink group-hover:underline">
                  <bdi>{product.name}</bdi>
                </span>
                {product.variant_title !== null && (
                  <span className="text-sm text-dusk-ink">
                    <bdi>{product.variant_title}</bdi>
                  </span>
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
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={productsHref(locale, { status: "active", sort: "stock" })}
        className="inline-flex min-h-11 min-w-11 items-center self-start text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
      >
        {t.seeAll}
      </Link>
    </VendorOverviewNumbersPart>
  );
}
