import ProductIcon from "@/app/components/global/ProductIcon";
import StoreHeading from "@/app/components/global/StoreHeading";
import StoreFaqList from "@/app/components/website/s/storeSlug/StoreFaqList";
import type { SectionContext } from "@/app/components/website/s/storeSlug/storeSectionRegistry";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import type { FaqSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";
import { cn } from "@/app/lib/global/utils";

type StoreFaqSectionProps = SectionContext & { data: FaqSectionProps };

/*
  Questions in the store's own colors (build notes 16): the heading on its
  fill beside the white questions panel, with two of the store's product
  drawings under it. With one or two questions the heading becomes a band
  above the panel, which takes the full width. On a phone the drawings go
  and the heading is a short band. The panel keeps its own open state.
*/
export default async function StoreFaqSection({ store, locale, sectionId, data }: StoreFaqSectionProps) {
  const headingId = `${sectionId}-heading`;
  const t = getTranslations(locale, "storefront").faq;
  const products = (await getStoreProducts(store.slug))?.data ?? [];
  const drawings = [...new Set(products.map((product) => product.icon))].slice(0, 2);
  const hasHeading = data.heading !== null;
  const hasDrawings = drawings.length > 0;
  const stacked = data.items.length <= 2;
  /*
    The coloured panel holds the heading and the drawings. Without a heading
    the drawings are all it carries, and they are gone on a phone, so there
    it would be an empty band; with neither it is not drawn at all.
  */
  const showPanel = hasHeading || hasDrawings;

  return (
    <section
      aria-labelledby={hasHeading ? headingId : undefined}
      aria-label={hasHeading ? undefined : t.label}
      className="pt-28 first:pt-16 max-sm:pt-21 max-sm:first:pt-12"
    >
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <div className={cn("grid gap-6", showPanel && !stacked && "lg:grid-cols-[1fr_2fr]")}>
          {showPanel && (
            <div
              className={cn(
                "flex flex-col justify-between overflow-hidden rounded-xl bg-store p-9 text-store-on max-sm:min-h-[120px] max-sm:justify-center max-sm:p-6",
                !hasHeading && "max-sm:hidden",
              )}
            >
              {hasHeading && (
                <StoreHeading store={store} size="section" id={headingId} tone="fill" className="max-w-[16ch]">
                  {data.heading}
                </StoreHeading>
              )}
              {hasDrawings && (
                <div
                  aria-hidden="true"
                  className={cn("mt-auto hidden items-end gap-5 sm:flex", !hasHeading && "mt-0")}
                >
                  {drawings.map((icon) => (
                    <ProductIcon key={icon} name={icon} stroke={2.5} className="w-[92px] shrink-0" />
                  ))}
                </div>
              )}
            </div>
          )}
          <StoreFaqList sectionId={sectionId} items={data.items} />
        </div>
      </div>
    </section>
  );
}
