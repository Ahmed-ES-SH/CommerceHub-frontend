import StoreFeaturedPlinth from "@/app/components/global/storeSections/StoreFeaturedPlinth";
import StoreSectionHead from "@/app/components/global/storeSections/StoreSectionHead";
import type { SectionContext } from "@/app/components/global/storeSections/storeSectionRegistry";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import type { FeaturedSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

type StoreFeaturedSectionProps = SectionContext & { data: FeaturedSectionProps; pageData: StorePageData };

/*
  Featured products: the products the vendor picked, in the vendor's
  order, standing on plinths along one kerb like a window display. Picks
  that no longer exist are dropped, and a product picked twice shows once;
  with none left the section is skipped. Below 820px the display scrolls
  sideways on its kerb.
*/
export default function StoreFeaturedSection({
  store,
  locale,
  sectionId,
  data,
  pageData,
}: StoreFeaturedSectionProps) {
  const byId = new Map(pageData.products.map((product) => [product.id, product]));
  const seen = new Set<string>();
  const picked = data.product_ids.flatMap((id): ProductCard[] => {
    const product = byId.get(id);
    if (!product || seen.has(id)) return [];
    seen.add(id);
    return [product];
  });
  if (!picked.length) return null;

  const headingId = `${sectionId}-heading`;
  return (
    <section aria-labelledby={headingId} className="pt-section">
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <StoreSectionHead store={store} id={headingId} heading={data.heading} lede={data.lede} />
        <div className="overflow-x-auto overscroll-x-contain max-md:-mx-7 max-md:px-7 max-sm:-mx-[18px] max-sm:px-[18px] max-md:[mask-image:linear-gradient(to_right,black_calc(100%-48px),transparent)] max-md:rtl:[mask-image:linear-gradient(to_left,black_calc(100%-48px),transparent)]">
          <div className="min-w-max md:min-w-0">
            <ul className="flex items-end justify-center gap-7 px-8 max-md:justify-start max-md:gap-4 max-md:ps-2.5 max-md:pe-14">
              {picked.map((product, index) => (
                <StoreFeaturedPlinth key={product.id} product={product} index={index} locale={locale} />
              ))}
            </ul>
            <div aria-hidden="true" className="kerb relative" />
          </div>
        </div>
      </div>
    </section>
  );
}
