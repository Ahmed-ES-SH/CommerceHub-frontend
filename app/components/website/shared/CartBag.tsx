import BagShape from "@/app/components/website/shared/BagShape";
import ProductIcon from "@/app/components/website/shared/ProductIcon";
import StoreName from "@/app/components/website/shared/StoreName";
import { storeThemeStyle } from "@/app/helpers/website/storeThemeStyle";
import { cn } from "@/app/lib/global/utils";
import type { ProductIconName } from "@/app/lib/website/productIcons";
import type { StoreRef } from "@/app/lib/website/types";

type CartBagProps = {
  store: StoreRef;
  /** Printed under the name, e.g. "2 items". */
  countLabel: string;
  /** Up to two item icons peeking out of the top. */
  peek?: ProductIconName[];
  /** Change it (e.g. to the cart's add counter) to make the bag hop. */
  hopKey?: number;
  className?: string;
};

/*
  One store's bag (DESIGN.md, Cart Bags): drawn in the store color with its
  own handle, its name printed in its own face, item icons peeking out.
  Decorative: callers give the store's name to assistive tech in text.
*/
export default function CartBag({ store, countLabel, peek = [], hopKey = 0, className }: CartBagProps) {
  const { width, height, handle } = store.theme.bag;

  return (
    <div
      key={hopKey}
      aria-hidden="true"
      className={cn("relative shrink-0", hopKey > 0 && "animate-bag-hop", className)}
      style={{ ...storeThemeStyle(store.theme), width, height }}
    >
      <div className="absolute inset-x-0 top-0 z-1 mx-auto flex w-fit -translate-y-[48%]">
        {peek.slice(0, 2).map((icon, index) => (
          <ProductIcon key={`${icon}-${index}`} name={icon} stroke={5} className="size-[54px] text-night-ink" />
        ))}
      </div>
      <BagShape handle={handle} width={width} height={height} />
      <div className="absolute inset-x-0 top-[36%] z-2 px-3 text-center text-store-on">
        <StoreName store={store} role="bag" className="block" />
        <small className="tnum mt-2 block text-[0.74rem] opacity-85">{countLabel}</small>
      </div>
    </div>
  );
}
