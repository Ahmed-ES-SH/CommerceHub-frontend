"use client";

import { useState } from "react";
import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import ListFilterPills from "@/app/components/global/ListFilterPills";
import ListPagination from "@/app/components/global/ListPagination";
import ListSearchField from "@/app/components/global/ListSearchField";
import VendorProductDialogs from "@/app/components/vendorDashboard/vendor/products/VendorProductDialogs";
import VendorProductsEmpty from "@/app/components/vendorDashboard/vendor/products/VendorProductsEmpty";
import VendorProductsList from "@/app/components/vendorDashboard/vendor/products/VendorProductsList";
import VendorProductsTable from "@/app/components/vendorDashboard/vendor/products/VendorProductsTable";
import VendorStockDialog from "@/app/components/vendorDashboard/shared/VendorStockDialog";
import type { VendorProductList } from "@/app/helpers/dashboard/getVendorProducts";
import {
  nextSort,
  type ProductSort,
  type ProductSortKey,
} from "@/app/helpers/dashboard/vendorProductSort";
import {
  applyProductChanges,
  productFilters,
  productsHref,
  type ProductChange,
  type ProductChanges,
  type ProductListStatus,
} from "@/app/helpers/dashboard/vendorProductsView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useVendorProductActions } from "@/app/hooks/dashboard/useVendorProductActions";
import { useVendorStockAdjust } from "@/app/hooks/dashboard/useVendorStockAdjust";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The products of the store with their filters, search, sort, page and
  dialogs. The server sends the page the address asks for; what the seller
  archives, deletes, nominates or restocks here changes a row only after the
  helper answered. A new address clears those row changes.
*/
export default function VendorProductsPanel({
  locale,
  list,
  status,
  q,
  sort,
  storeSlug,
  readOnly,
  categoryNames,
  scenario,
}: {
  locale: Locale;
  list: VendorProductList;
  status: ProductListStatus | null;
  q: string;
  sort: ProductSort | null;
  storeSlug: string;
  readOnly: boolean;
  categoryNames: Record<string, string>;
  scenario: string;
}) {
  const t = useTranslation("vendorProducts.pagination");
  const tableTexts = useTranslation("vendorProducts.table");
  const filterTexts = useTranslation("vendorProducts.filters");
  const searchTexts = useTranslation("vendorProducts.search");
  const addressKey = `${status ?? "all"}|${q}|${sort ?? ""}|${list.meta.current_page}|${scenario}`;
  const [state, setState] = useState({ key: addressKey, changes: {} as ProductChanges });
  if (state.key !== addressKey) setState({ key: addressKey, changes: {} });
  const changes = state.changes;
  // One product's changes add up: an archived product keeps the units just set.
  const change = (id: string, next: ProductChange) =>
    setState((current) => ({
      ...current,
      changes: { ...current.changes, [id]: { ...current.changes[id], ...next } },
    }));
  const actions = useVendorProductActions({ scenario, onChange: change });
  const stock = useVendorStockAdjust({
    locale,
    scenario,
    onSaved: (id, options) => change(id, { options }),
  });
  const { items, counts, total } = applyProductChanges(list, changes, status);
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
  const sortHref = (key: ProductSortKey) =>
    productsHref(locale, { status, q, sort: nextSort(sort, key) }, scenario);

  const empty = (
    <VendorProductsEmpty
      locale={locale}
      status={status}
      q={q}
      sort={sort}
      noProducts={counts.all === 0}
      readOnly={readOnly}
      scenario={scenario}
    />
  );
  const toolbar =
    counts.all > 0 ? (
      <>
        <ListFilterPills
          label={filterTexts.label}
          items={productFilters.map((filter) => {
            const key = filter ?? "all";
            return {
              key,
              label: filterTexts[key],
              count: formatNumber(counts[key], locale),
              href: productsHref(locale, { status: filter, q, sort }, scenario),
              current: filter === status,
              alert: filter === "sold_out" && counts.sold_out > 0,
            };
          })}
        />
        <ListSearchField
          action={routes.vendor.products(locale)}
          label={searchTexts.label}
          placeholder={searchTexts.placeholder}
          className="min-w-0 flex-1 md:max-w-72"
        />
        {items.length > 0 && (
          <p
            aria-live="polite"
            className="tnum m-0 ms-auto text-sm text-dusk-ink max-md:w-full max-md:text-end"
          >
            {formatMessage(t.status, {
              from: formatNumber(from, locale),
              to: formatNumber(from + items.length - 1, locale),
              total: formatNumber(total, locale),
            })}
          </p>
        )}
      </>
    ) : undefined;

  return (
    <section className="flex min-w-0 flex-col gap-5">
      {counts.all === 0 ? (
        empty
      ) : (
        <DashboardListFrame
          label={tableTexts.caption}
          toolbar={toolbar}
          pagination={
            items.length > 0 ? (
              <ListPagination
                current={current}
                last={last}
                hrefFor={(page) => productsHref(locale, { status, q, sort, page }, scenario)}
                labels={{
                  variant: "numbered",
                  label: t.label,
                  previous: t.previous,
                  next: t.next,
                  pageLabel: (page) => ({
                    text: formatNumber(page, locale),
                    ariaLabel: formatMessage(t.page, { page: formatNumber(page, locale) }),
                  }),
                }}
                className="mt-0"
              />
            ) : undefined
          }
        >
          {items.length === 0 ? (
            empty
          ) : (
            <>
              <VendorProductsTable
                {...rows}
                categoryNames={categoryNames}
                sort={sort}
                sortHref={sortHref}
              />
              <VendorProductsList {...rows} />
            </>
          )}
        </DashboardListFrame>
      )}

      <VendorProductDialogs actions={actions} />
      <VendorStockDialog adjust={stock} locale={locale} />
    </section>
  );
}
