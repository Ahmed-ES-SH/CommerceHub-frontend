"use client";

import { useState } from "react";
import PillButton from "@/app/components/global/PillButton";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

export default function CheckoutCartCombinedNotice({
  adjustments,
  className,
}: {
  adjustments: { productName: string; quantity: number }[];
  className?: string;
}) {
  const t = useTranslation("checkout");
  const [visible, setVisible] = useState(true);
  if (!visible || adjustments.length === 0) return null;

  return (
    <section className={cn("rounded-xl border-2 border-night-ink bg-canvas-white p-5 sm:p-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-bold text-night-ink">{t.combinedCartTitle}</h2>
          <ul className="mt-1 text-dusk-ink">
            {adjustments.map((adjustment) => (
              <li key={adjustment.productName}>
                {richMessage(t.combinedCartAdjustment, {
                  product: <bdi>{adjustment.productName}</bdi>,
                  quantity: adjustment.quantity,
                })}
              </li>
            ))}
          </ul>
        </div>
        <PillButton variant="lineSmall" onClick={() => setVisible(false)} className="min-h-12 sm:min-h-[34px]">
          {t.gotIt}
        </PillButton>
      </div>
    </section>
  );
}
