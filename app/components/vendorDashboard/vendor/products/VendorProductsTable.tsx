"use client";

import Link from "next/link";
import SortableColumnHeader from "@/app/components/global/SortableColumnHeader";
import VendorProductAdjustButton from "@/app/components/vendorDashboard/vendor/products/VendorProductAdjustButton";
import VendorProductHomeStatus from "@/app/components/vendorDashboard/vendor/products/VendorProductHomeStatus";
import VendorProductPrice from "@/app/components/vendorDashboard/vendor/products/VendorProductPrice";
import VendorProductRowMenu from "@/app/components/vendorDashboard/vendor/products/VendorProductRowMenu";
import VendorProductStatus from "@/app/components/vendorDashboard/vendor/products/VendorProductStatus";
import VendorProductStock from "@/app/components/vendorDashboard/vendor/products/VendorProductStock";
import VendorProductThumb from "@/app/components/vendorDashboard/shared/VendorProductThumb";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import {
  sortDirection,
  type ProductSort,
  type ProductSortKey,
} from "@/app/helpers/dashboard/vendorProductSort";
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
  /** The store is open: not waiting for approval, rejected or suspended. */
  storeOpen: boolean;
  /** The shared demo seller, who can't request featuring. */
  demoSeller: boolean;
  /** The rows' category names in the page's language, by category id. */
  categoryNames: Record<string, string>;
  onArchive: (product: VendorProductSummary) => void;
  onUnarchive: (product: VendorProductSummary) => void;
  onDelete: (product: VendorProductSummary) => void;
  onNominate: (product: VendorProductSummary) => void;
  onAdjust: (product: VendorProductSummary) => void;
};

const head = "py-2 px-3 text-[0.88rem] font-semibold text-dusk-ink text-start";
const cell = "px-3 py-2 align-middle";
const sortableHead = "py-2";
const featuredHelpId = "vendor-products-featured-help";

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
  storeOpen,
  demoSeller,
  categoryNames,
  onArchive,
  onUnarchive,
  onDelete,
  onNominate,
  onAdjust,
  sort,
  sortHref,
}: VendorProductRowsProps & {
  sort: ProductSort | null;
  sortHref: (key: ProductSortKey) => string;
}) {
  const t = useTranslation("vendorProducts");
  const optionsCount = useTranslation("stockAdjust.optionsCount");
  const sortable = (key: ProductSortKey, label: string) => (
    <SortableColumnHeader
      label={label}
      href={sortHref(key)}
      direction={sortDirection(sort, key)}
      className={sortableHead}
    />
  );

  function productOptionLine(product: VendorProductSummary) {
    const sku = product.options[0]?.sku;
    if (product.options.length > 1) {
      return formatPlural(optionsCount, product.options.length, locale);
    }
    if (!sku) return <span aria-hidden="true">—</span>;
    return (
      <bdi dir="ltr" className="tnum">
        {sku}
      </bdi>
    );
  }

  return (
    <div className="hidden xl:block">
      <p id={featuredHelpId} className="sr-only">
        {t.homeStatus.featuredHelp}
      </p>
      <table className="w-full table-auto border-collapse text-start">
        <caption className="sr-only">{t.table.caption}</caption>
        <thead>
          <tr className="h-12 border-b border-kerb-line">
            {sortable("name", t.columns.product)}
            <th scope="col" className={cn(head, "hidden min-[90rem]:table-cell")}>
              {t.columns.category}
            </th>
            {sortable("price", t.columns.price)}
            {sortable("stock", t.columns.available)}
            {sortable("status", t.columns.status)}
            <th scope="col" className={head} aria-describedby={featuredHelpId}>
              {t.columns.homePage}
            </th>
            <th scope="col" className={head}>
              <span className="sr-only">{t.columns.actions}</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {items.map((product) => (
            <tr key={product.id}>
              <td className={cn(cell, "min-w-64")}>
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
                      {productOptionLine(product)}
                    </p>
                  </div>
                </div>
              </td>
              <td className={cn(cell, "hidden text-[0.92rem] text-dusk-ink min-[90rem]:table-cell")}>
                {product.category ? categoryNames[product.category.id] : "—"}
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
              <td className={cn(cell, "w-px whitespace-nowrap text-end")}>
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
                    storeOpen={storeOpen}
                    demoSeller={demoSeller}
                    onArchive={onArchive}
                    onUnarchive={onUnarchive}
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
