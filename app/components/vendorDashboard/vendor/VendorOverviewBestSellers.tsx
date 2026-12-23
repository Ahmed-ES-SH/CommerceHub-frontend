import Link from "next/link";
import VendorOrderThumb from "@/app/components/vendorDashboard/shared/VendorOrderThumb";
import VendorOverviewNumbersPart from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersPart";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorBestSeller } from "@/app/helpers/dashboard/getVendorStats";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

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
        <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[0.95rem]">
          {products.map((product) => (
            <li key={product.product_id}>
              {/* The Overview is on sample data, so its ids match no real product.
                  Plan 14 reads real products and restores the per-product link. */}
              <Link
                href={routes.vendor.products(locale)}
                className="group flex min-h-11 items-center gap-3"
              >
                <VendorOrderThumb image={product.image} icon={product.icon} size="sm" />
                <span className="min-w-0 flex-1 font-semibold break-words text-night-ink group-hover:underline">
                  <bdi>{product.name}</bdi>
                </span>
                <span className="tnum shrink-0 text-dusk-ink">
                  {formatPlural(t.bestSellers.sold, product.sold, locale)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </VendorOverviewNumbersPart>
  );
}
