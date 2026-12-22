"use client";

import { useId } from "react";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useShopperCart } from "@/app/hooks/global/useShopperCart";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CartAdjustment } from "@/app/lib/global/cartTypes";
import { MAX_LINE_QUANTITY } from "@/app/lib/global/shopperCart/cartLines";
import type { Messages } from "@/app/lib/global/translations";
import { cn } from "@/app/lib/global/utils";

function changeText({ type, to }: CartAdjustment, texts: Messages["cart"]["merge"]): string {
  switch (type) {
    case "quantity_reduced":
      return to < MAX_LINE_QUANTITY ? texts.fewerLeft : texts.mostPerItem;
    case "removed_unavailable":
      return texts.soldOut;
    case "removed_store_unavailable":
      return texts.storeUnavailable;
  }
}

/** What changed when the guest cart moved into the account, until "Got it" (build notes 01). */
export default function CartMergeNotice({ className }: { className?: string }) {
  const t = useTranslation("cart");
  const { mergeNotice, dismissMergeNotice } = useShopperCart();
  // The cart and the checkout page can both be in the document.
  const headingId = useId();
  if (mergeNotice.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className={cn("rounded-xl border-2 border-night-ink bg-canvas-white p-5 sm:p-6", className)}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 id={headingId} className="text-title font-bold">{t.merge.title}</h2>
          <p className="mt-1 text-dusk-ink">{t.merge.text}</p>
        </div>
        <button
          type="button"
          onClick={dismissMergeNotice}
          className="min-h-11 px-2 font-semibold text-awning-cobalt underline underline-offset-4"
        >
          {t.merge.gotIt}
        </button>
      </div>
      <ul className="mt-3 list-disc ps-5 text-night-ink">
        {mergeNotice.map((adjustment, index) => (
          // Two merges can change the same item, and the list only grows at its end.
          <li key={index}>
            {richMessage(changeText(adjustment, t.merge), {
              product: adjustment.productName ? <bdi>{adjustment.productName}</bdi> : t.unnamedItem,
              to: adjustment.to,
            })}
          </li>
        ))}
      </ul>
    </section>
  );
}
