"use client";

import CartBag from "@/app/components/website/shared/CartBag";
import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import { unitsInBag } from "@/app/helpers/global/unitsInBag";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useToast } from "@/app/hooks/global/useToast";
import type { CartItem } from "@/app/lib/global/cartTypes";
import { routes } from "@/app/lib/global/routes";
import type { LastAdd, ShopperCartStore } from "@/app/lib/global/shopperCart/shopperCartTypes";
import { cn } from "@/app/lib/global/utils";

/** Grows with every add to this bag; 0 keeps the bag still. */
function hopKeyOf(items: CartItem[], lastAdd: LastAdd | null): number {
  if (!lastAdd) return 0;
  return items.some((item) => item.variantId === lastAdd.variantId) ? lastAdd.seq : 0;
}

/*
  The live cart as bags on a Night Ink shelf, one per store, each with its
  subtotal and its own "Check out" (DESIGN.md, Cart Bags). Adding a product
  makes its bag hop, or a new bag appear. On phones only the drawn bags
  shrink; subtotals and buttons keep their size, and the shelf runs to the
  screen's edges so the next bag shows.
*/
export default function HomeBags({
  bags,
  lastAdd,
}: {
  bags: ShopperCartStore[];
  lastAdd: LastAdd | null;
}) {
  const locale = useLocale();
  const t = useTranslation("common.cart");
  const checkoutOne = useTranslation("common.toast.checkoutOne");
  const { showToast } = useToast();

  return (
    <div className="overflow-x-auto max-sm:-mx-[18px] max-sm:px-[18px]">
      <ul
        aria-label={t.bagsLabel}
        className="grid auto-cols-[minmax(184px,1fr)] grid-flow-col grid-rows-[auto_auto] pt-17.5 pb-1 max-sm:w-max max-sm:min-w-full max-sm:auto-cols-[minmax(156px,1fr)]"
      >
        {bags.map(({ store, canSell, items, subtotalCents, updating }) => {
          const countLabel = formatPlural(t.items, unitsInBag(items), locale);
          const checkoutLabel = formatMessage(t.checkoutLabel, { store: isolate(store.name) });
          return (
            <li key={store.slug} className="row-span-2 grid grid-rows-subgrid">
              <div className="flex items-end justify-center border-b-12 border-night-ink px-2.5 max-sm:px-2">
                <CartBag
                  store={store}
                  countLabel={countLabel}
                  peek={[...new Set(items.map((item) => item.icon))]}
                  hopKey={hopKeyOf(items, lastAdd)}
                  className="max-sm:zoom-[0.78] max-sm:[&_small]:text-[0.96rem]"
                />
              </div>
              <div className="grid content-start justify-items-center gap-2 pt-3">
                <span className="sr-only">
                  {richMessage(t.bagSummary, {
                    store: <bdi>{store.name}</bdi>,
                    items: countLabel,
                  })}
                </span>
                <p
                  aria-busy={updating}
                  className={cn("tnum text-center text-[0.9rem] text-dusk-ink", updating && "opacity-60")}
                >
                  {richMessage(t.subtotal, {
                    amount: (
                      <Money
                        cents={subtotalCents}
                        locale={locale}
                        className="font-bold text-night-ink"
                      />
                    ),
                  })}
                </p>
                {canSell ? (
                  <PillLink
                    variant="lineSmall"
                    href={routes.checkout(locale, store.slug)}
                    aria-label={checkoutLabel}
                    onClick={() =>
                      showToast(
                        formatMessage(checkoutOne, {
                          store: isolate(store.name),
                        }),
                      )
                    }
                  >
                    {t.checkout}
                  </PillLink>
                ) : (
                  <>
                    <PillButton variant="lineSmall" disabled aria-label={checkoutLabel}>
                      {t.checkout}
                    </PillButton>
                    <p className="text-center text-[0.86rem] text-night-ink">{t.storeUnavailable}</p>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
