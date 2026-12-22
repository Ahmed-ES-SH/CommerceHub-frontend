import Money from "@/app/components/global/Money";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperCartStore } from "@/app/lib/global/shopperCart/shopperCartTypes";
import { cn } from "@/app/lib/global/utils";

/** Laravel's subtotal. It is dimmed while the one for the shopper's last change is on its way. */
export default function CartSubtotal({ group, locale }: { group: ShopperCartStore; locale: Locale }) {
  const t = useTranslation("cart");
  return (
    <div aria-busy={group.updating} className={cn("flex flex-col gap-1", group.updating && "opacity-50")}>
      <p className="font-semibold text-dusk-ink">{t.subtotal}</p>
      <p className="text-2xl font-bold leading-none text-night-ink tnum">
        <Money cents={group.subtotalCents} locale={locale} />
      </p>
      <p className="text-sm text-dusk-ink">{t.exclTaxShipping}</p>
    </div>
  );
}
