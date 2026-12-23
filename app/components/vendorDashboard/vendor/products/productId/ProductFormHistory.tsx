"use client";

import { useId } from "react";
import PillButton from "@/app/components/global/PillButton";
import ProductFormHistoryEntry from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormHistoryEntry";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import type { ProductStockHistory } from "@/app/hooks/dashboard/useProductStockHistory";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductVariant } from "@/app/lib/dashboard/vendorTypes";

/*
  Stock history of a saved product (plan 07, D5): how the units in the shop
  changed, newest first. Units held for orders being paid are left out.
*/
export default function ProductFormHistory({
  productId,
  history,
  variants,
}: {
  productId: string;
  history: ProductStockHistory;
  variants: VendorProductVariant[];
}) {
  const t = useTranslation("productForm.history");
  const locale = useLocale();
  const titleId = useId();
  const { list, page, busy, failed, show } = history;

  /** Null for the one version of a product without options. */
  function optionOf(variantId: string): string | null {
    const variant = variants.find((each) => each.id === variantId);
    if (!variant) return t.unknownOption;
    if (variant.attributes.length > 0) return variant.title;
    return variants.length > 1 ? variant.sku : null;
  }

  return (
    <section
      aria-labelledby={titleId}
      aria-busy={busy}
      className="flex flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <div className="flex flex-col gap-1">
        <h2
          id={titleId}
          className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]"
        >
          {t.title}
        </h2>
        <p className="m-0 text-[0.95rem] text-dusk-ink">{t.note}</p>
      </div>

      {failed && (
        <div role="alert" className="flex flex-col items-start gap-3">
          <p className="m-0 font-semibold text-error-brick">{t.failed}</p>
          <PillButton variant="lineSmall" onClick={() => void show(productId, page)}>
            {t.tryAgain}
          </PillButton>
        </div>
      )}
      {list && list.data.length === 0 && <p className="m-0 text-dusk-ink">{t.none}</p>}
      {list && list.data.length > 0 && (
        <ol className="m-0 flex list-none flex-col gap-4 border-s-2 border-kerb-line ps-4">
          {list.data.map((movement) => (
            <ProductFormHistoryEntry
              key={movement.id}
              movement={movement}
              option={optionOf(movement.variant_id)}
            />
          ))}
        </ol>
      )}

      {list && list.meta.last_page > 1 && (
        <nav aria-label={t.pages} className="flex flex-wrap items-center gap-3">
          <PillButton
            variant="lineSmall"
            disabled={busy || list.meta.current_page <= 1}
            onClick={() => void show(productId, list.meta.current_page - 1)}
          >
            {t.newer}
          </PillButton>
          <p role="status" className="tnum m-0 text-[0.95rem] text-dusk-ink">
            {formatMessage(t.page, {
              page: formatNumber(list.meta.current_page, locale),
              pages: formatNumber(list.meta.last_page, locale),
            })}
          </p>
          <PillButton
            variant="lineSmall"
            disabled={busy || list.meta.current_page >= list.meta.last_page}
            onClick={() => void show(productId, list.meta.current_page + 1)}
          >
            {t.older}
          </PillButton>
        </nav>
      )}
    </section>
  );
}
