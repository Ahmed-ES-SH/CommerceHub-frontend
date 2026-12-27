import Image from "next/image";
import StoreBandLogo from "@/app/components/global/StoreBandLogo";
import StoreName from "@/app/components/global/StoreName";
import StoreThemePlinth from "@/app/components/vendorDashboard/vendor/theme/StoreThemePlinth";
import { sizedPhotoUrl } from "@/app/helpers/global/sizedPhotoUrl";
import type { ProductCard, StoreCard, StoreHeroImage } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

/** How many goods stand in the window. */
const GOODS_SHOWN = 3;
/** The store photo in a window without goods, in CSS pixels. */
const PHOTO_SIZE = 640;

/*
  The open shopfront (build notes 19): the name band, with the logo when the
  store has one, and its goods behind the glass. A store without products
  shows its own photo there, or only its color when it has none. Needs the
  store layer on an ancestor.
*/
export default function StoreThemeFront({
  store,
  photo,
  products,
  locale,
}: {
  store: StoreCard;
  photo: StoreHeroImage | null;
  products: ProductCard[];
  locale: Locale;
}) {
  const goods = products.slice(0, GOODS_SHOWN);

  return (
    <div aria-hidden="true" className="flex h-40 flex-col px-2 md:h-[300px]">
      <div className="flex h-13 flex-none items-center gap-3 rounded-t-lg bg-store px-4 text-store-on md:h-16 md:px-5">
        <StoreBandLogo logo={store.logo} />
        <StoreName store={store} role="fascia" className="block min-w-0 truncate py-2" />
      </div>
      <div className="relative flex min-h-0 flex-1 justify-center gap-3 overflow-hidden border-x-10 border-store bg-store-tint px-3 pt-3 max-md:pt-2">
        {goods.map((product, index) => (
          <StoreThemePlinth key={product.id} product={product} index={index} locale={locale} />
        ))}
        {goods.length === 0 && photo && (
          <Image
            src={sizedPhotoUrl(photo.url, PHOTO_SIZE)}
            alt=""
            fill
            sizes={`${PHOTO_SIZE}px`}
            className="object-cover"
          />
        )}
        <div className="glass-reflection pointer-events-none absolute inset-0 z-2" />
      </div>
      <div className="kerb -mx-2 h-2.5 flex-none bg-kerb-deep" />
    </div>
  );
}
