"use client";

import PillButton from "@/app/components/global/PillButton";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/*
  The stock of a saved option (build notes 6, Edit product): a number, never a
  field, and the button that opens the Adjust stock panel. In a row of the
  options list the button stands under the number from lg.
*/
export default function ProductFormSavedStock({
  units,
  inRow,
  buttonLabel,
  onAdjust,
}: {
  units: number;
  inRow: boolean;
  /** Names the option, when the page has more than one of these buttons. */
  buttonLabel?: string;
  /** Left out when the stock can only be read. */
  onAdjust?: () => void;
}) {
  const t = useTranslation("productForm.fields");
  const adjust = useTranslation("stockAdjust");
  const locale = useLocale();

  return (
    <div className="flex flex-col gap-2">
      <span className={cn("min-h-6 text-[0.9rem] font-semibold", inRow && "lg:sr-only")}>
        {t.inStock}
      </span>
      <div
        className={cn(
          "flex flex-wrap items-center gap-x-4 gap-y-1",
          inRow && "lg:flex-col lg:items-start",
        )}
      >
        <bdi dir="ltr" className="tnum min-h-12 content-center text-base text-night-ink">
          {formatNumber(units, locale)}
        </bdi>
        {onAdjust && (
          <PillButton
            variant="lineSmall"
            aria-label={buttonLabel}
            onClick={onAdjust}
            className={cn("min-h-11", inRow && "lg:px-2")}
          >
            {adjust.button}
          </PillButton>
        )}
      </div>
    </div>
  );
}
