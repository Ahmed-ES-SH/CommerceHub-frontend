"use client";

import { useState } from "react";
import ListPagination from "@/app/components/global/ListPagination";
import VendorProductDialogs from "@/app/components/vendorDashboard/vendor/products/VendorProductDialogs";
import VendorProductsEmpty from "@/app/components/vendorDashboard/vendor/products/VendorProductsEmpty";
import VendorProductsFilters from "@/app/components/vendorDashboard/vendor/products/VendorProductsFilters";
import VendorProductsList from "@/app/components/vendorDashboard/vendor/products/VendorProductsList";
import VendorProductsSearch from "@/app/components/vendorDashboard/vendor/products/VendorProductsSearch";
import VendorProductsTable from "@/app/components/vendorDashboard/vendor/products/VendorProductsTable";
import VendorShelfNumbers from "@/app/components/vendorDashboard/vendor/products/VendorShelfNumbers";
import VendorStockDialog from "@/app/components/vendorDashboard/shared/VendorStockDialog";
import type { VendorProductList } from "@/app/helpers/dashboard/getVendorProducts";
import {
  applyProductChanges,
  productsHref,
  type ProductChange,
  type ProductChanges,
} from "@/app/helpers/dashboard/vendorProductsView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useVendorProductActions } from "@/app/hooks/dashboard/useVendorProductActions";
import { useVendorStockAdjust } from "@/app/hooks/dashboard/useVendorStockAdjust";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductStatus, VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The products of the store with their filters, search, page and dialogs.
  The server sends the page the address asks for; what the seller archives,
  deletes or nominates here changes a row only after the helper answered.
  The page mounts this with a key made of the address, so a new address starts clean.
*/
export default function VendorProductsPanel({
  locale,
  list,
  status,
  q,
  storeSlug,
  readOnly,
  categoryNames,
  scenario,
}: {
  locale: Locale;
  list: VendorProductList;
  status: VendorProductStatus | null;
  q: string;
  storeSlug: string;
  readOnly: boolean;
  categoryNames: Record<string, string>;
  scenario: string;
}) {
  const t = useTranslation("vendorProducts.pagination");
  const [changes, setChanges] = useState<ProductChanges>({});
  // One product's changes add up: an archived product keeps the units just set.
  const change = (id: string, next: ProductChange) =>
    setChanges((current) => ({ ...current, [id]: { ...current[id], ...next } }));
  const actions = useVendorProductActions({ scenario, onChange: change });
  const stock = useVendorStockAdjust({
    locale,
    scenario,
    onSaved: (id, options) => change(id, { options }),
  });
  const { items, counts, shelf, total } = applyProductChanges(list, changes, status);
  const { current_page: current, last_page: last, per_page: perPage } = list.meta;
  const from = (current - 1) * perPage + 1;
  const rows = {
    locale,
    items,
    storeSlug,
    readOnly,
    onArchive: (product: VendorProductSummary) => actions.openDialog("archive", product),
    onDelete: (product: VendorProductSummary) => actions.openDialog("delete", product),
    onNominate: (product: VendorProductSummary) => actions.openDialog("nominate", product),
    onAdjust: stock.openPanel,
  };

  return (
    <section className="flex min-w-0 flex-col gap-5">
      {counts.all > 0 && <VendorShelfNumbers locale={locale} shelf={shelf} />}
      {counts.all > 0 && (
        <div className="flex min-w-0 flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <VendorProductsFilters
            locale={locale}
            status={status}
            q={q}
            counts={counts}
            scenario={scenario}
          />
          <VendorProductsSearch locale={locale} status={status} q={q} scenario={scenario} />
        </div>
      )}

      {items.length === 0 ? (
        <VendorProductsEmpty
          locale={locale}
          status={status}
          q={q}
          noProducts={counts.all === 0}
          readOnly={readOnly}
          scenario={scenario}
        />
      ) : (
        <>
          <VendorProductsTable {...rows} categoryNames={categoryNames} />
          <VendorProductsList {...rows} />
          <ListPagination
            current={current}
            last={last}
            hrefFor={(page) => productsHref(locale, { status, q, page }, scenario)}
            labels={{
              variant: "compact",
              label: t.label,
              previous: t.previous,
              next: t.next,
              status: formatMessage(t.status, {
                from: formatNumber(from, locale),
                to: formatNumber(from + items.length - 1, locale),
                total: formatNumber(total, locale),
              }),
            }}
          />
        </>
      )}

      <VendorProductDialogs actions={actions} />
      <VendorStockDialog adjust={stock} locale={locale} />
    </section>
  );
}
