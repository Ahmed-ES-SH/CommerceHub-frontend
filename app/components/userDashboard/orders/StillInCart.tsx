"use client";

import PillLink from "@/app/components/global/PillLink";
import StillInCartBag from "@/app/components/userDashboard/orders/StillInCartBag";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useCart } from "@/app/hooks/global/useCart";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useCartBags } from "@/app/hooks/global/useCartBags";
import { routes } from "@/app/lib/global/routes";

/** Build notes 18: three bags at most, then "and N more bags". */
const MAX_BAGS = 3;

/*
  The dark shelf under the orders: the shopper's live cart, one bag per store,
  hidden while the cart is empty. Each bag is its own order.
*/
export default function StillInCart() {
  const locale = useLocale();
  const t = useTranslation("myOrders");
  const { hydrated } = useCart();
  const bags = useCartBags();

  if (!hydrated || bags.length === 0) return null;

  const shown = bags.slice(0, MAX_BAGS);
  const more = bags.length - shown.length;

  return (
    <section
      aria-labelledby="still-in-cart-heading"
      className="grid items-center gap-10 rounded-2xl bg-night-ink p-9 text-canvas-white lg:grid-cols-[1.2fr_1fr] max-sm:p-5"
    >
      <div className="flex flex-col gap-5">
        <h2 id="still-in-cart-heading" className="text-headline">
          {t.stillInCart.title}
        </h2>
        <div className="flex flex-col gap-4">
          <ul className="grid grid-cols-3 items-end gap-4 max-sm:grid-cols-2">
            {shown.map((bag) => (
              <li key={bag.store.slug} className="flex justify-center">
                <StillInCartBag bag={bag} locale={locale} />
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="h-3 rounded-sm bg-ink-line" />
          {more > 0 && (
            <p className="text-center text-[0.9rem] text-ink-haze">
              {formatPlural(t.stillInCart.moreBags, more, locale)}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col items-start gap-5">
        <p className="font-heading text-[1.6rem] font-extrabold leading-tight">
          {t.stillInCart.note}
        </p>
        <PillLink variant="accent" href={routes.cart(locale)}>
          {t.goToCart}
        </PillLink>
      </div>
    </section>
  );
}
