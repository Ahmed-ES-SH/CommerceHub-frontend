"use client";

import StillInCartBag from "@/app/components/userDashboard/orders/StillInCartBag";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useShopperCartBags } from "@/app/hooks/global/useShopperCartBags";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/** Build notes 18: three bags at most, then "and N more bags". */
const MAX_BAGS = 3;

/*
  The compact dark band under the orders: the shopper's live cart, one row
  per store. A cart that is empty, loading or failed has no bags, so the band
  is hidden. Each bag is its own order.
*/
export default function StillInCart() {
  const locale = useLocale();
  const t = useTranslation("myOrders");
  const { stores: bags } = useShopperCartBags();

  if (bags.length === 0) return null;

  const shown = bags.slice(0, MAX_BAGS);
  const more = bags.length - shown.length;

  return (
    <section
      aria-labelledby="still-in-cart-heading"
      className="rounded-2xl bg-night-ink p-6 text-canvas-white sm:p-8 max-sm:p-5"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h2 id="still-in-cart-heading" className="text-tool-title text-canvas-white">
          {t.stillInCart.title}
        </h2>
        <p className="text-[0.92rem] text-ink-haze">{t.stillInCart.note}</p>
      </div>
      <ul className="mt-4 flex flex-col divide-y divide-ink-rule">
        {shown.map((bag) => (
          <StillInCartBag key={bag.store.slug} bag={bag} locale={locale} />
        ))}
      </ul>
      {more > 0 && (
        <p className="mt-2 text-[0.88rem] text-ink-haze">
          {formatPlural(t.stillInCart.moreBags, more, locale)}
        </p>
      )}
    </section>
  );
}
