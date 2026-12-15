"use client";

import CartBag from "@/app/components/website/shared/CartBag";
import Money from "@/app/components/global/Money";
import PillLink from "@/app/components/global/PillLink";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useCart } from "@/app/hooks/global/useCart";
import { useCartBags } from "@/app/hooks/global/useCartBags";
import { useToast } from "@/app/hooks/global/useToast";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  The live cart as bags on a Night Ink shelf, one per store, each with its
  subtotal and its own "Check out" (DESIGN.md, Cart Bags). Adding a product
  makes its bag hop, or a new bag appear. On phones only the drawn bags
  shrink; subtotals and buttons keep their size, and the shelf runs to the
  screen's edges so the next bag shows.
*/
export default function HomeBags() {
  const locale = useLocale();
  const t = useTranslation("common.cart");
  const checkoutOne = useTranslation("common.toast.checkoutOne");
  const { hydrated, lastAdd } = useCart();
  const bags = useCartBags();
  const { showToast } = useToast();

  return (
    <div className="overflow-x-auto max-sm:-mx-[18px] max-sm:px-[18px]">
      <ul
        aria-label={t.bagsLabel}
        className={cn(
          "grid auto-cols-[minmax(184px,1fr)] grid-flow-col grid-rows-[auto_auto] pt-17.5 pb-1 max-sm:auto-cols-[minmax(156px,1fr)]",
          bags.length > 0 && "max-sm:w-max max-sm:min-w-full",
        )}
      >
        {hydrated && bags.length === 0 && (
          <li className="row-span-2 mx-auto max-w-[36ch] self-center text-center text-dusk-ink">
            {t.empty}
          </li>
        )}
        {bags.map(({ store, lines, itemCount, subtotalCents }) => {
          const peek = [...new Set(lines.map((line) => line.icon))];
          return (
            <li key={store.slug} className="row-span-2 grid grid-rows-subgrid">
              <div className="flex items-end justify-center border-b-12 border-night-ink px-2.5 max-sm:px-2">
                <CartBag
                  store={store}
                  countLabel={formatPlural(t.items, itemCount, locale)}
                  peek={peek}
                  hopKey={lastAdd?.storeSlug === store.slug ? lastAdd.seq : 0}
                  className="max-sm:zoom-[0.78] max-sm:[&_small]:text-[0.96rem]"
                />
              </div>
              <div className="grid content-start justify-items-center gap-2 pt-3">
                <span className="sr-only">
                  {richMessage(t.bagSummary, {
                    store: <bdi>{store.name}</bdi>,
                    items: formatPlural(t.items, itemCount, locale),
                  })}
                </span>
                <p className="tnum text-center text-[0.9rem] text-dusk-ink">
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
                <PillLink
                  variant="lineSmall"
                  href={routes.checkout(locale, store.slug)}
                  aria-label={formatMessage(t.checkoutLabel, {
                    store: isolate(store.name),
                  })}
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
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
