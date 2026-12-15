import VendorOverviewNumbersPart from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersPart";
import type { VendorBestSeller } from "@/app/helpers/dashboard/getVendorStats";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* "Best sellers" (build notes 04): the products that sold the most units. */
export default function VendorOverviewBestSellers({
  locale,
  products,
}: {
  locale: Locale;
  products: VendorBestSeller[];
}) {
  const t = getTranslations(locale, "vendorOverview").numbers;

  return (
    <VendorOverviewNumbersPart title={t.bestSellers.title}>
      {products.length === 0 ? (
        <p className="text-[0.95rem] text-dusk-ink">{t.noSales}</p>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[0.95rem]">
          {products.map((product) => (
            <li key={product.product_id} className="flex items-baseline justify-between gap-3">
              <bdi className="min-w-0 font-semibold break-words text-night-ink">{product.name}</bdi>
              <span className="tnum shrink-0 text-dusk-ink">
                {formatPlural(t.bestSellers.sold, product.sold, locale)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </VendorOverviewNumbersPart>
  );
}
