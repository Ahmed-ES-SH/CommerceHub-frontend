"use client";

import Link from "next/link";
import VendorProductAdjustButton from "@/app/components/vendorDashboard/vendor/products/VendorProductAdjustButton";
import VendorProductHomeStatus from "@/app/components/vendorDashboard/vendor/products/VendorProductHomeStatus";
import VendorProductPrice from "@/app/components/vendorDashboard/vendor/products/VendorProductPrice";
import VendorProductRowMenu from "@/app/components/vendorDashboard/vendor/products/VendorProductRowMenu";
import VendorProductStatus from "@/app/components/vendorDashboard/vendor/products/VendorProductStatus";
import VendorProductStock from "@/app/components/vendorDashboard/vendor/products/VendorProductStock";
import VendorProductThumb from "@/app/components/vendorDashboard/shared/VendorProductThumb";
import type { VendorProductRowsProps } from "@/app/components/vendorDashboard/vendor/products/VendorProductsTable";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

/*
  The products as a list, for the screens too narrow for the table (build
  notes 5): a 64px photo, then the name, the price, what is left, the status
  and the place on the home page, with the "More" menu beside them. Thin lines divide the products.
*/
export default function VendorProductsList({
  locale,
  items,
  storeSlug,
  readOnly,
  onArchive,
  onDelete,
  onNominate,
  onAdjust,
}: Omit<VendorProductRowsProps, "categoryNames">) {
  const t = useTranslation("vendorProducts");

  return (
    <ul aria-label={t.table.caption} className="divide-y divide-kerb-line border-t-2 border-night-ink xl:hidden">
      {items.map((product) => (
        <li key={product.id} className="flex items-start gap-3.5 py-4">
          <VendorProductThumb product={product} size="list" />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <Link
              href={routes.vendor.product(locale, product.id)}
              className="text-[1rem] font-bold text-night-ink hover:text-awning-cobalt"
            >
              <bdi>{product.name}</bdi>
            </Link>
            <p className="tnum text-[0.95rem] font-semibold text-night-ink">
              <VendorProductPrice product={product} locale={locale} />
            </p>
            <VendorProductStock product={product} locale={locale} display="labelled" />
            <div>
              <VendorProductStatus status={product.status} />
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[0.88rem] font-semibold text-dusk-ink">{t.columns.homePage}</span>
              <VendorProductHomeStatus product={product} />
            </div>
            <div className="pt-1.5">
              <VendorProductAdjustButton product={product} readOnly={readOnly} onAdjust={onAdjust} />
            </div>
          </div>
          <VendorProductRowMenu
            locale={locale}
            product={product}
            storeSlug={storeSlug}
            readOnly={readOnly}
            onArchive={onArchive}
            onDelete={onDelete}
            onNominate={onNominate}
          />
        </li>
      ))}
    </ul>
  );
}
