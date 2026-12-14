import StoreCategoryTiles, { type StoreCategoryTile } from "@/app/components/website/s/storeSlug/StoreCategoryTiles";
import StoreSectionHead from "@/app/components/website/s/storeSlug/StoreSectionHead";
import type { SectionContext } from "@/app/components/website/s/storeSlug/storeSectionRegistry";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { getStoreCategories } from "@/app/helpers/website/getStoreCategories";
import type { CategoriesGridSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

type StoreCategoriesGridSectionProps = SectionContext & { data: CategoriesGridSectionProps };

/*
  Categories grid (build notes 16): the vendor's chosen categories, in their
  order, as tiles. A category with nothing in this store is dropped; with
  none left the section is skipped. The tile count and name are platform
  text, translated here; the first product supplies the photo or line icon.
*/
export default async function StoreCategoriesGridSection({
  store,
  locale,
  sectionId,
  data,
}: StoreCategoriesGridSectionProps) {
  const categories = await getStoreCategories(store.slug);
  const byId = new Map(categories.map((category) => [category.id, category]));
  const names: Record<string, string> = getTranslations(locale, "storefront").categories;

  const orderedIds = [...new Set(data.category_ids)];
  const tiles: StoreCategoryTile[] = orderedIds.flatMap((id) => {
    const category = byId.get(id);
    if (!category) return [];
    return [
      {
        slug: category.slug,
        name: names[category.slug] ?? category.name,
        count: category.count,
        image: category.firstProduct.image,
        icon: category.firstProduct.icon,
      },
    ];
  });
  if (!tiles.length) return null;

  const headingId = `${sectionId}-heading`;
  return (
    <section aria-labelledby={headingId} className="pt-28 first:pt-16 max-sm:pt-21 max-sm:first:pt-12">
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <StoreSectionHead store={store} id={headingId} heading={data.heading} lede={null} />
        <StoreCategoryTiles tiles={tiles} locale={locale} storeSlug={store.slug} face={store.theme.face} />
      </div>
    </section>
  );
}
