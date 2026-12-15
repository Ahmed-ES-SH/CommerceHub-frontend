"use client";

import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import ProductFormOptionName from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormOptionName";
import { optionLabel } from "@/app/helpers/dashboard/productOptionLabel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormVersionValues } from "@/app/lib/dashboard/productFormSchema";

/* An archived option: shoppers no longer see it, and nothing in it can be edited. */
export default function ProductFormArchivedRow({
  version,
  onHand,
  onBringBack,
}: {
  version: ProductFormVersionValues;
  /** The units in the shop now. */
  onHand: number;
  /** Left out when the option can't come back. */
  onBringBack?: () => void;
}) {
  const t = useTranslation("productForm");
  const joiner = useTranslation("common.listJoiner");
  const locale = useLocale();

  return (
    <li className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-[10px] border border-kerb-line p-4 text-[0.9rem] text-dusk-ink lg:rounded-none lg:border-0 lg:border-b lg:px-3 lg:py-3">
      <span className="min-w-0 text-base font-bold [overflow-wrap:anywhere]">
        <ProductFormOptionName attributes={version.attributes} />
      </span>
      <span className="rounded-full bg-pavement px-2.5 py-1 text-[0.8rem] font-semibold">
        {t.options.archived}
      </span>
      <span dir="ltr" className="min-w-0 [overflow-wrap:anywhere]">
        {version.sku}
      </span>
      {version.priceCents !== null && (
        <Money cents={version.priceCents} locale={locale} className="tnum" />
      )}
      <span>
        {t.fields.inStock}:{" "}
        <bdi dir="ltr" className="tnum">
          {formatNumber(onHand, locale)}
        </bdi>
      </span>
      {onBringBack && (
        <PillButton
          aria-label={formatMessage(t.options.bringBackOption, {
            option: optionLabel(version.attributes, t, joiner),
          })}
          onClick={onBringBack}
          className="ms-auto min-h-11"
        >
          {t.options.bringBack}
        </PillButton>
      )}
    </li>
  );
}
