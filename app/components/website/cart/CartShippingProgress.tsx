import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { FREE_SHIPPING_MIN_CENTS } from "@/app/lib/global/shipping";
import type { ShopperCartStore } from "@/app/lib/global/shopperCart/shopperCartTypes";
import { cn } from "@/app/lib/global/utils";

export default function CartShippingProgress({ group, locale }: { group: ShopperCartStore; locale: Locale }) {
  const t = useTranslation("cart");
  const missingCents = FREE_SHIPPING_MIN_CENTS - group.subtotalCents;
  const progress = Math.min(100, (group.subtotalCents / FREE_SHIPPING_MIN_CENTS) * 100);
  return (
    <div aria-busy={group.updating} className={cn("flex flex-col gap-2", group.updating && "opacity-50")}>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-pavement"
        role="progressbar"
        aria-label={t.freeShippingProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div className="h-full rounded-full bg-store" style={{ width: `${progress}%` }} />
      </div>
      {missingCents > 0 && (
        <p className="text-sm text-dusk-ink">
          {richMessage(t.freeShippingRemaining, {
            amount: <Money cents={missingCents} locale={locale} />,
          })}
        </p>
      )}
    </div>
  );
}
