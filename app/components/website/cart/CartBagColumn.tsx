import BagShape from "@/app/components/global/BagShape";
import ProductIcon from "@/app/components/global/ProductIcon";
import StoreName from "@/app/components/global/StoreName";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreRef } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";
import { useTranslation } from "@/app/hooks/global/useTranslations";

export default function CartBagColumn({
  store,
  itemCount,
  icons,
  locale,
}: {
  store: StoreRef;
  itemCount: number;
  icons: ProductIconName[];
  locale: Locale;
}) {
  const t = useTranslation("cart");
  const bag = store.theme.bag;
  return (
    <div className="flex flex-col items-center justify-center py-2">
      <div
        className="relative max-w-full origin-top scale-90 sm:scale-100"
        style={{ width: bag.width, height: bag.height }}
      >
        <BagShape handle={bag.handle} width={bag.width} height={bag.height} />
        <div className="absolute start-5 end-5 top-0 z-10 flex justify-center gap-1">
          {icons.slice(0, 2).map((icon, index) => (
            <ProductIcon key={`${icon}-${index}`} name={icon} className="size-8 text-night-ink" />
          ))}
        </div>
        <div className="absolute start-2 end-2 top-[58%] flex flex-col items-center text-store-on">
          <StoreName store={store} role="bag" className="max-w-full text-center" />
          <span className="mt-1 text-xs">{formatPlural(t.items, itemCount, locale)}</span>
        </div>
      </div>
      <div aria-hidden="true" className="kerb mt-1 w-[min(100%,200px)]" />
    </div>
  );
}
