"use client";

import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";

/*
  "Adjust stock" in a product's row (build notes 5). An archived product is
  off the shelf, so it has none. A suspended store may only look: the button
  is off and says why, for a screen reader too, because a disabled button
  takes no focus.
*/
export default function VendorProductAdjustButton({
  product,
  readOnly,
  onAdjust,
}: {
  product: VendorProductSummary;
  readOnly: boolean;
  onAdjust: (product: VendorProductSummary) => void;
}) {
  const t = useTranslation("vendorProducts.adjust");
  // No option on the shelf means no units to count.
  if (product.status === "archived" || product.options.length === 0) return null;
  const label = formatMessage(t.buttonLabel, { name: isolate(product.name) });

  return (
    <PillButton
      variant="lineSmall"
      className="min-h-11"
      disabled={readOnly}
      title={readOnly ? t.suspended : undefined}
      aria-label={readOnly ? `${label}. ${t.suspended}` : label}
      onClick={() => onAdjust(product)}
    >
      {t.button}
    </PillButton>
  );
}
