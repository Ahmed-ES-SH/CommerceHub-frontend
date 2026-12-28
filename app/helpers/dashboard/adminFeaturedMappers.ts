import { localizedCategoryName } from "@/app/helpers/global/localizedCategoryName";
import { toStoreLook } from "@/app/helpers/global/orderMappers";
import { NEUTRAL_PRODUCT_ICON } from "@/app/helpers/website/catalogFallback";
import { mapCardImage } from "@/app/helpers/website/catalogMappers";
import type {
  ApiAdminFeaturedLists,
  ApiAdminFeaturedProduct,
  ApiAdminProductSearch,
} from "@/app/lib/dashboard/adminFeaturedSchemas";
import type {
  AdminFeaturedLists,
  AdminFeaturedProduct,
  AdminFeaturedSearchAnswer,
} from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* How the admin's featured products map onto adminFeaturedTypes.ts. */

function toFeaturedProduct(
  { id, category, image, store, ...product }: ApiAdminFeaturedProduct,
  locale: Locale,
): AdminFeaturedProduct {
  return {
    ...product,
    id: String(id),
    category_name: localizedCategoryName(locale, category),
    image: image && mapCardImage(image, id, product.name),
    // The API sends neither an icon nor the slug that the sample icons are found by.
    icon: NEUTRAL_PRODUCT_ICON,
    store: { ...toStoreLook(store), status: store.status },
  };
}

export function toAdminFeaturedLists(
  { data, meta }: ApiAdminFeaturedLists,
  locale: Locale,
): AdminFeaturedLists {
  return {
    nominated: data.nominated.map((product) => toFeaturedProduct(product, locale)),
    featured: data.featured.map((product) => toFeaturedProduct(product, locale)),
    nominated_total: meta.nominated_total,
  };
}

export function toAdminFeaturedSearch(
  { data, meta }: ApiAdminProductSearch,
  locale: Locale,
): AdminFeaturedSearchAnswer {
  return { data: data.map((product) => toFeaturedProduct(product, locale)), meta };
}
