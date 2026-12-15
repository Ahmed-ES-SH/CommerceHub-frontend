import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import StoreName from "@/app/components/global/StoreName";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";

/** How many goods stand in the window. */
const GOODS_SHOWN = 3;

/*
  The open shopfront (build notes 19): the name band, with the logo when the
  store has one, and its goods behind the glass. Needs the store layer on an
  ancestor.
*/
export default function StoreThemeFront({
  store,
  products,
}: {
  store: StoreCard;
  products: ProductCard[];
}) {
  return (
    <div aria-hidden="true" className="flex h-40 flex-col px-2 md:h-[340px] xl:h-auto xl:min-h-[340px] xl:flex-1">
      <div className="flex h-13 flex-none items-center gap-3 rounded-t-lg bg-store px-4 text-store-on md:h-16 md:px-5">
        {store.logo && (
          <Image
            src={store.logo.urls}
            alt=""
            width={40}
            height={40}
            unoptimized
            className="size-9 flex-none rounded-lg bg-canvas-white object-contain p-1 md:size-10"
          />
        )}
        <StoreName store={store} role="fascia" className="block min-w-0 truncate py-1" />
      </div>
      <div className="relative flex min-h-0 flex-1 items-end justify-around gap-3 overflow-hidden border-x-10 border-store bg-store-tint px-3 pt-3">
        {products.slice(0, GOODS_SHOWN).map((product) => (
          <ProductIcon
            key={product.id}
            name={product.icon}
            className="h-full max-h-40 min-w-0 flex-1 text-store-tx"
          />
        ))}
        <div className="glass-reflection pointer-events-none absolute inset-0 z-2" />
      </div>
      <div className="kerb -mx-2 h-2.5 flex-none bg-kerb-deep" />
    </div>
  );
}
