import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

/**
  Whether shoppers see nothing of a section that passes its check: the
  storefront skips one whose chosen products or categories are all gone, and
  All products in a store without any (build notes 19).
*/
export function sectionShowsNothing(section: DraftSection, pageData: StorePageData): boolean {
  switch (section.type) {
    case "featured_products": {
      const chosen = section.props.product_ids;
      return !pageData.products.some((product) => chosen.includes(product.id));
    }
    case "categories_grid": {
      const chosen = section.props.category_ids;
      return !pageData.categories.some((category) => chosen.includes(category.id));
    }
    case "product_grid":
      return pageData.products.length === 0;
    default:
      return false;
  }
}
