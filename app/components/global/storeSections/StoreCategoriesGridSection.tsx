import StoreCategoryTiles, { type StoreCategoryTile } from "@/app/components/global/storeSections/StoreCategoryTiles";
import StoreSectionHead from "@/app/components/global/storeSections/StoreSectionHead";
import type { SectionContext } from "@/app/components/global/storeSections/storeSectionRegistry";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { CategoriesGridSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

type StoreCategoriesGridSectionProps = SectionContext & {
  data: CategoriesGridSectionProps;
  pageData: StorePageData;
};

/*
  Categories grid (build notes 16): the vendor's chosen categories, in their
  order, as tiles. A category with nothing in this store is dropped; with
  none left the section is skipped. One product of each supplies the photo or
  line icon. Each tile carries the category's two names; the tiles are a
  client component and pick the page's language there. A heading is optional,
  and without one the section carries none.
*/
export default function StoreCategoriesGridSection({
  store,
  locale,
  sectionId,
  data,
  pageData,
}: StoreCategoriesGridSectionProps) {
  const byId = new Map(pageData.categories.map((category) => [category.id, category]));
  const headingId = `${sectionId}-heading`;

  const orderedIds = [...new Set(data.category_ids)];
  const tiles: StoreCategoryTile[] = orderedIds.flatMap((id) => {
    const category = byId.get(id);
    if (!category) return [];
    return [
      {
        slug: category.slug,
        name: category.name,
        name_ar: category.name_ar,
        count: category.count,
        image: category.tileProduct.image,
        icon: category.tileProduct.icon,
      },
    ];
  });
  if (!tiles.length) return null;

  return (
    <section
      aria-labelledby={data.heading === null ? undefined : headingId}
      className="pt-section"
    >
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        {data.heading !== null && (
          <StoreSectionHead store={store} id={headingId} heading={data.heading} lede={null} />
        )}
        <StoreCategoryTiles tiles={tiles} locale={locale} storeSlug={store.slug} face={store.theme.face} />
      </div>
    </section>
  );
}
