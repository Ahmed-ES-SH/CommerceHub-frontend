import { Info } from "lucide-react";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CheckoutData } from "@/app/helpers/website/getCheckoutData";
import { cn } from "@/app/lib/global/utils";

/**
 * The price lines of the bag: what it comes to before the payment. Without
 * totals only the subtotal shows, and that the rest is on its way.
 */
export default function CheckoutTotals({
  subtotal,
  totals,
  updating,
  className,
}: {
  subtotal: CheckoutData["subtotal"];
  totals: CheckoutData["totals"];
  /** Newer totals are on their way. */
  updating: boolean;
  className?: string;
}) {
  const t = useTranslation("checkout");
  return (
    <dl aria-busy={updating} className={cn("flex flex-col gap-2", updating && "opacity-60", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <dt className="text-dusk-ink">{t.subtotal}</dt>
        <dd className="font-semibold text-night-ink"><bdi dir="ltr">{subtotal}</bdi></dd>
      </div>
      {totals && (
        <>
          {totals.discountCents > 0 && (
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-dusk-ink">{t.discount}</dt>
              <dd className="font-semibold text-night-ink"><bdi dir="ltr">−{totals.discount}</bdi></dd>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-dusk-ink">{t.shipping}</dt>
              <dd className="font-semibold text-night-ink">
                {totals.isShippingFree ? t.free : <bdi dir="ltr">{totals.shipping}</bdi>}
              </dd>
            </div>
            <p className="text-sm text-dusk-ink">
              {richMessage(t.freeShippingNote, { amount: <bdi dir="ltr">{totals.freeShippingThreshold}</bdi> })}
            </p>
            {totals.couponNote && (
              <p className="flex items-start gap-2 text-sm text-night-ink">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <span>
                  {richMessage(t.couponShippingNote, {
                    amount: <bdi dir="ltr">{totals.couponNote.discountedSubtotal}</bdi>,
                    threshold: <bdi dir="ltr">{totals.couponNote.threshold}</bdi>,
                  })}
                </span>
              </p>
            )}
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-dusk-ink">{t.taxLabel}</dt>
            <dd className="font-semibold text-night-ink"><bdi dir="ltr">{totals.tax}</bdi></dd>
          </div>
          <div className="mt-1 flex items-baseline justify-between gap-4 border-t-2 border-night-ink pt-3">
            <dt className="text-lg font-bold text-night-ink">{t.total}</dt>
            <dd className="text-2xl font-bold leading-none text-night-ink">
              <bdi dir="ltr">{totals.total}</bdi>
            </dd>
          </div>
        </>
      )}
      {!totals && updating && (
        <div className="mt-1 flex items-baseline justify-between gap-4 border-t-2 border-night-ink pt-3">
          <dt className="text-lg font-bold text-night-ink">{t.total}</dt>
          <dd className="text-dusk-ink">{t.calculatingTotal}</dd>
        </div>
      )}
      <p className="flex items-start gap-2 text-sm text-dusk-ink">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        <span>{t.exclTaxDetails}</span>
      </p>
    </dl>
  );
}
