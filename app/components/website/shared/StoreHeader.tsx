import ProductIcon from "@/app/components/website/shared/ProductIcon";
import StoreBreadcrumb from "@/app/components/website/shared/StoreBreadcrumb";
import StoreName from "@/app/components/website/shared/StoreName";
import StoreShutter from "@/app/components/website/shared/StoreShutter";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import { storeNameSizes } from "@/app/helpers/website/storeNameSizes";
import { storeThemeStyle } from "@/app/helpers/website/storeThemeStyle";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import type { StoreCard } from "@/app/lib/website/types";

type StoreHeaderProps = {
  store: StoreCard;
  locale: Locale;
  /** On a product page: the product's name for the breadcrumb line. */
  productName?: string;
  /** Roll the shutter up on load (the one entrance). Default true. */
  entrance?: boolean;
};

/** Up to four of the store's goods stand in the window, at stepped sizes. */
const GOODS = 4;
const GOOD_SIZES = ["size-[86px]", "size-[64px]", "size-[76px]", "size-[58px] max-md:hidden"];

/*
  A storefront's page header (DESIGN.md, Extending the System: Storefront
  pages): the store's open front under the platform header. A fascia in
  `c` carries the store's name in its own face (the page's h1) and its
  product count; the glass in `tint` holds the store's own description, a
  line on how its bag checks out, and a few of its goods. The shutter rolls
  up once on load. Then the kerb and road, and a note row with the
  breadcrumb and the demo label. Store color stays on the front only.
*/
export default async function StoreHeader({ store, locale, productName, entrance = true }: StoreHeaderProps) {
  const t = getTranslations(locale, "storefront").header;
  const common = getTranslations(locale, "common").store;
  const products = (await getStoreProducts(store.slug))?.data ?? [];
  const goods = [...new Set(products.map((product) => product.icon))].slice(0, GOODS);
  const count = formatPlural(common.products, store.product_count, locale);

  return (
    <div className="site-wrap pt-8 max-sm:pt-5" style={storeThemeStyle(store.theme)}>
      <div className="flex min-h-[84px] items-center gap-5 rounded-t-lg bg-store px-6 py-3 text-store-on max-sm:min-h-16 max-sm:px-4">
        <h1 className="min-w-0">
          <StoreName
            store={store}
            role="directory"
            style={storeNameSizes(store.theme.face, "directory", "directoryCompact")}
            className="block text-(length:--name-lg) max-sm:text-(length:--name-sm)"
          />
        </h1>
        <span className="tnum ms-auto shrink-0 text-[0.9rem] opacity-85">{count}</span>
      </div>

      <div className="relative overflow-hidden border-x-12 border-store bg-store-tint max-sm:border-x-8">
        <div className="relative z-1 flex min-h-[208px] items-end justify-between gap-10 px-[26px] pt-7 max-md:min-h-0 max-md:flex-col max-md:items-stretch max-md:gap-6 max-md:px-4 max-md:pt-6">
          <div className="self-start pb-8 max-md:pb-0">
            <p className="max-w-[30ch] text-[1.4rem] leading-[1.3] font-semibold max-sm:text-[1.15rem]">
              <bdi>{store.description}</bdi>
            </p>
            <p className="tnum mt-2 max-w-[54ch] text-[0.95rem] opacity-78">
              {richMessage(t.meta, { products: count, store: <bdi>{store.name}</bdi> })}
            </p>
          </div>
          <div aria-hidden="true" className="flex shrink-0 items-end gap-5 max-md:justify-end max-md:gap-3.5">
            {goods.map((icon, index) => (
              <ProductIcon
                key={icon}
                name={icon}
                stroke={4}
                className={cn("-mb-0.5 text-store-tx max-md:size-[52px]", GOOD_SIZES[index])}
              />
            ))}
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
