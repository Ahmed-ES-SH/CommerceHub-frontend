import StoreProductGrid from "@/app/components/website/s/storeSlug/StoreProductGrid";
import StoreSectionHead from "@/app/components/website/s/storeSlug/StoreSectionHead";
import type { SectionContext } from "@/app/components/website/s/storeSlug/storeSectionRegistry";
import { getCategories } from "@/app/helpers/website/getCategories";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import { storeThemeStyle } from "@/app/helpers/website/storeThemeStyle";
import type { ProductGridSectionProps } from "@/app/lib/website/types";

type StoreProductGridSectionProps = SectionContext & { data: ProductGridSectionProps };

/** A category this store sells in, with the ids of its products there. */
export type StoreCategory = { slug: string; name: string; productIds: string[] };

/*
  Product grid: every product of the store as product cards, with a
  category filter when the vendor turned it on and the store sells in more
  than one category. Categories follow the platform tree's order.
*/
export default async function StoreProductGridSection({ store, locale, sectionId, data }: StoreProductGridSectionProps) {
  const [all, tree] = await Promise.all([getStoreProducts(store.slug), getCategories()]);
  const products = all?.data ?? [];
  if (!products.length) return null;

  let categories: StoreCategory[] = [];
  if (data.show_filter) {
    const children = tree.flatMap((parent) => parent.children);
    const lists = await Promise.all(
      children.map((child) => getStoreProducts(store.slug, { category: child.slug })),
    );
    categories = children
      .map((child, index) => ({
        slug: child.slug,
        name: child.name,
        productIds: lists[index]?.data.map((product) => product.id) ?? [],
      }))
      .filter((category) => category.productIds.length > 0);
  }

  const headingId = `${sectionId}-heading`;
  return (
    <section aria-labelledby={headingId} className="pt-28 first:pt-16 max-sm:pt-21 max-sm:first:pt-12">
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <StoreSectionHead store={store} id={headingId} heading={data.heading} lede={data.lede} />
        <StoreProductGrid
          products={products}
          categories={categories.length > 1 ? categories : []}
          locale={locale}
        />
      </div>
    </section>
  );
}
