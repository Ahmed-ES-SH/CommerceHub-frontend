import { useState } from "react";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ResolvedCart } from "@/app/helpers/website/resolveCart";

export default function CartAdjustmentNotice({
  adjustments,
}: {
  adjustments: ResolvedCart["adjustments"];
}) {
  const t = useTranslation("cart");
  const [visible, setVisible] = useState(true);
  if (!visible || adjustments.length === 0) return null;

  return (
    <section
      aria-labelledby="cart-adjustments-heading"
      className="rounded-xl border-2 border-night-ink bg-canvas-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 id="cart-adjustments-heading" className="text-title font-bold">{t.adjustmentsTitle}</h2>
          <p className="mt-1 text-dusk-ink">{t.adjustmentsText}</p>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="min-h-11 px-2 font-semibold text-awning-cobalt underline underline-offset-4"
        >
          {t.gotIt}
        </button>
      </div>
      <ul className="mt-3 list-disc ps-5 text-night-ink">
        {adjustments.map((adjustment) => (
          <li key={`${adjustment.type}-${adjustment.productSlug}`}>
            {adjustment.type === "quantity_reduced"
              ? richMessage(t.adjustmentQuantity, {
                  product: <bdi>{adjustment.productName}</bdi>,
                  to: adjustment.to,
                })
              : richMessage(t.adjustmentRemoved, { product: <bdi>{adjustment.productName}</bdi> })}
          </li>
        ))}
      </ul>
    </section>
  );
}
