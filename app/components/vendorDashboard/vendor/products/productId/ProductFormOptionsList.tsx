"use client";

import Money from "@/app/components/global/Money";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductVariant } from "@/app/lib/dashboard/vendorTypes";
import { cn } from "@/app/lib/global/utils";

/*
  A saved product with several options (build notes 6). Part 1 edits none of
  them, so every one is shown as it is saved; saving sends them all back.
*/
export default function ProductFormOptionsList({
  options,
}: {
  options: VendorProductVariant[];
}) {
  const t = useTranslation("productForm");
  const locale = useLocale();

  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {options.map((option) => (
        <li
          key={option.id}
          className={cn(
            "flex flex-wrap items-center gap-x-6 gap-y-2 rounded-[10px] border border-kerb-line p-3",
            option.status === "archived" && "text-dusk-ink",
          )}
        >
          <span className="font-semibold">
            <bdi>{option.title}</bdi>
          </span>
          <span dir="ltr" className="text-sm text-dusk-ink">
            {option.sku}
          </span>
          <Money cents={option.price_cents} locale={locale} className="text-sm font-semibold" />
          <span className="text-sm text-dusk-ink">
            {t.fields.inStock}:{" "}
            <bdi dir="ltr" className="tnum text-night-ink">
              {formatNumber(option.on_hand, locale)}
            </bdi>
          </span>
          {option.status === "archived" && (
            <span className="rounded-full bg-pavement px-2.5 py-1 text-[0.8rem] font-semibold">
              {t.options.archived}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
