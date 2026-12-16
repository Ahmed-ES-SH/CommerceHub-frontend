import ProductPhoto from "@/app/components/global/ProductPhoto";
import StoreBreadcrumb from "@/app/components/website/shared/StoreBreadcrumb";
import StoreNameBand from "@/app/components/global/storeSections/StoreNameBand";
import StoreShutter from "@/app/components/global/StoreShutter";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

type StoreHeaderProps = {
  store: StoreCard;
  locale: Locale;
  /** On a product page: the product's name for the breadcrumb line. */
  productName?: string;
  /** Roll the shutter up on load (the one entrance). Default true. */
  entrance?: boolean;
};

/** Up to four of the store's pictured goods stand in the window, at stepped sizes. */
const GOOD_SIZES = [
  { className: "size-[124px]", pixels: 124 },
  { className: "size-[92px]", pixels: 92 },
  { className: "size-[108px]", pixels: 108 },
  { className: "size-[84px] max-md:hidden", pixels: 84 },
] as const;

/*
  A storefront's page header (DESIGN.md, Extending the System: Storefront
  pages): the store's open front under the platform header. A fascia in
  `c` carries the store's name in its own face (the page's h1) and its
  product count; the glass in `tint` holds the store's own description, a
  line on how its bag checks out, and framed photos of its goods standing
  on the kerb. The shutter rolls up once on load. Then the kerb and road,
  and a note row with the breadcrumb and the demo label. Store color stays
  on the front only.
*/
export default async function StoreHeader({ store, locale, productName, entrance = true }: StoreHeaderProps) {
  const t = getTranslations(locale, "storefront").header;
  const common = getTranslations(locale, "common").store;
  const products = (await getStoreProducts(store.slug))?.data ?? [];
  const goods = products.filter((product) => product.image).slice(0, GOOD_SIZES.length);
  const count = formatPlural(common.products, store.product_count, locale);

  return (
    <div className="site-wrap pt-8 max-sm:pt-5" style={storeThemeStyle(store.theme)}>
      <StoreNameBand store={store} countLabel={count} />

      <div className="relative overflow-hidden border-x-12 border-store bg-store-tint max-sm:border-x-8">
        <div className="relative z-1 flex min-h-[168px] items-end justify-between gap-10 px-[26px] pt-7 max-md:min-h-0 max-md:flex-col max-md:items-stretch max-md:gap-6 max-md:px-4 max-md:pt-6">
          <div className="self-start pb-8 max-md:pb-0">
            <p className="max-w-[30ch] text-[1.4rem] leading-[1.3] font-semibold max-sm:text-[1.15rem]">
              <bdi>{store.description}</bdi>
            </p>
            <p className="tnum mt-2 max-w-[54ch] text-[0.95rem] opacity-78">
              {richMessage(t.meta, { store: <bdi>{store.name}</bdi> })}
            </p>
          </div>
          <div aria-hidden="true" className="flex shrink-0 items-end gap-5 max-md:justify-end max-md:gap-3.5">
            {goods.map((product, index) => {
              const size = GOOD_SIZES[index];
              return (
                <span
                  key={product.id}
                  className={cn(
                    "relative block overflow-hidden rounded-t-md border-[3px] border-b-0 border-canvas-white bg-store-tint max-md:size-[68px]",
                    size.className,
                  )}
                >
                  <ProductPhoto product={product} size={size.pixels} />
                </span>
              );
            })}
          </div>
        </div>
        <div aria-hidden="true" className="glass-reflection pointer-events-none absolute inset-0 z-2" />
        {entrance && <StoreShutter />}
      </div>

      <div aria-hidden="true" className="kerb relative z-4 -mx-2.5" />
      <div aria-hidden="true" className="-mx-2.5 h-[22px] rounded-b-md bg-pavement-deep" />
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[0.95rem] text-dusk-ink">
        <StoreBreadcrumb store={store} locale={locale} productName={productName} />
        <p>{t.demo}</p>
      </div>
    </div>
  );
}
