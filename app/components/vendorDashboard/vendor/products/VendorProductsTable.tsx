"use client";

import Link from "next/link";
import VendorProductAdjustButton from "@/app/components/vendorDashboard/vendor/products/VendorProductAdjustButton";
import VendorProductHomeStatus from "@/app/components/vendorDashboard/vendor/products/VendorProductHomeStatus";
import VendorProductPrice from "@/app/components/vendorDashboard/vendor/products/VendorProductPrice";
import VendorProductRowMenu from "@/app/components/vendorDashboard/vendor/products/VendorProductRowMenu";
import VendorProductStatus from "@/app/components/vendorDashboard/vendor/products/VendorProductStatus";
import VendorProductStock from "@/app/components/vendorDashboard/vendor/products/VendorProductStock";
import VendorProductThumb from "@/app/components/vendorDashboard/shared/VendorProductThumb";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

export type VendorProductRowsProps = {
  locale: Locale;
  items: VendorProductSummary[];
  storeSlug: string;
  /** A suspended store may only look at its products. */
  readOnly: boolean;
  /** The names of categories in the page's language, by slug. */
  categoryNames: Record<string, string>;
  onArchive: (product: VendorProductSummary) => void;
  onDelete: (product: VendorProductSummary) => void;
  onNominate: (product: VendorProductSummary) => void;
  onAdjust: (product: VendorProductSummary) => void;
};

const head = "py-2 px-3 text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink text-start";
const cell = "px-3 py-2 align-middle";

/*
  The products as a table, for the wide screens (build notes 5). Narrower ones
  read the same rows as a list. The category column waits for 90rem, the
  design's width, because the columns do not all fit beside it before that.
*/
export default function VendorProductsTable({
  locale,
  items,
  storeSlug,
  readOnly,
  categoryNames,
  onArchive,
  onDelete,
  onNominate,
  onAdjust,
}: VendorProductRowsProps) {
  const t = useTranslation("vendorProducts");
  const optionsCount = useTranslation("stockAdjust.optionsCount");

  return (
    <div className="hidden xl:block">
      <table className="w-full border-collapse border-t-2 border-night-ink text-start">
        <caption className="sr-only">{t.table.caption}</caption>
        <thead>
          <tr className="h-12 border-b border-kerb-line">
            <th scope="col" className={head}>
              {t.columns.product}
            </th>
            <th scope="col" className={cn(head, "hidden min-[90rem]:table-cell")}>
              {t.columns.category}
            </th>
            <th scope="col" className={head}>
              {t.columns.price}
            </th>
            <th scope="col" className={head}>
              {t.columns.available}
            </th>
            <th scope="col" className={head}>
              {t.columns.status}
            </th>
            <th scope="col" className={head}>
              {t.columns.homePage}
            </th>
            <th scope="col" className={head}>
              <span className="sr-only">{t.columns.actions}</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {items.map((product) => (
            <tr key={product.id} className="h-[88px]">
              <td className={cell}>
                <div className="flex items-center gap-4">
                  <VendorProductThumb product={product} size="table" />
                  <div className="min-w-0">
                    <Link
                      href={routes.vendor.product(locale, product.id)}
                      className="text-[0.98rem] font-bold text-night-ink hover:text-awning-cobalt"
                    >
                      <bdi>{product.name}</bdi>
                    </Link>
                    <p className="line-clamp-1 text-[0.88rem] text-dusk-ink">
                      {product.options.length > 1 ? (
                        formatPlural(optionsCount, product.options.length, locale)
                      ) : (
                        <bdi>{product.description}</bdi>
                      )}
                    </p>
                  </div>
                </div>
              </td>
              <td className={cn(cell, "hidden text-[0.92rem] text-dusk-ink min-[90rem]:table-cell")}>
                {product.category
                  ? (categoryNames[product.category.slug] ?? product.category.name)
                  : "—"}
              </td>
              <td className={cn(cell, "text-[0.95rem] font-semibold text-night-ink")}>
                <span className="tnum">
                  <VendorProductPrice product={product} locale={locale} />
                </span>
              </td>
              <td className={cell}>
                <VendorProductStock product={product} locale={locale} display="count" />
              </td>
              <td className={cn(cell, "whitespace-nowrap")}>
                <VendorProductStatus status={product.status} />
              </td>
              <td className={cn(cell, "whitespace-nowrap")}>
                <VendorProductHomeStatus product={product} />
              </td>
              <td className={cn(cell, "text-end")}>
                <div className="inline-flex items-center gap-2">
                  <VendorProductAdjustButton
                    product={product}
                    readOnly={readOnly}
                    onAdjust={onAdjust}
                  />
                  <VendorProductRowMenu
                    locale={locale}
                    product={product}
                    storeSlug={storeSlug}
                    readOnly={readOnly}
                    onArchive={onArchive}
                    onDelete={onDelete}
                    onNominate={onNominate}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
