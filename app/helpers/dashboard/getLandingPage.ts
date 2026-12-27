import "server-only";
import type { SellerStoreFailure } from "@/app/helpers/dashboard/getSellerStore";
import { getSellerStorePage } from "@/app/helpers/dashboard/getSellerStorePage";
import { toDraftSections } from "@/app/helpers/global/storePageMappers";
import { NEUTRAL_PRODUCT_ICON } from "@/app/helpers/website/catalogFallback";
import { mapCardImage } from "@/app/helpers/website/catalogMappers";
import { toStorePageData } from "@/app/helpers/website/toStorePageData";
import type { DraftSection, LandingPage } from "@/app/lib/dashboard/landingPage";
import type { ApiVendorPage } from "@/app/lib/dashboard/landingPageSchemas";
import type { Locale } from "@/app/lib/global/locales";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

/*
  The seller's landing page: the draft of its sections, the version shoppers
  see, and the goods to choose from. It reads the signed-in person's store, so
  it belongs inside <Suspense>.
*/

export type LandingPageResult =
  | { kind: "ok"; page: LandingPage; pageData: StorePageData }
  | SellerStoreFailure;

/*
  Laravel only stores sections this app can read. One that can't be read would
  be gone after the next save, so it must not pass unnoticed.
*/
function readSections(stored: unknown[], storeId: number, version: "draft" | "published"): DraftSection[] {
  const sections = toDraftSections(stored);
  if (sections.length < stored.length) {
    console.error(
      `Landing page of store ${storeId}: ${stored.length - sections.length} ${version} section(s) couldn't be read.`,
    );
  }
  return sections;
}

/** The chosen products that the store still has but shoppers can't see. */
function hiddenProducts({ goods }: ApiVendorPage): LandingPage["hidden_products"] {
  return goods.hidden_products.map(({ id, name, image }) => ({
    id: String(id),
    name,
    image: image ? mapCardImage(image, id, name) : null,
    icon: NEUTRAL_PRODUCT_ICON,
  }));
}

export async function getLandingPage(locale: Locale): Promise<LandingPageResult> {
  const read = await getSellerStorePage(locale);
  if (read.kind !== "ok") return read;

  const { store, card, saved } = read;
  return {
    kind: "ok",
    pageData: toStorePageData(saved.goods),
    page: {
      storeId: store.id,
      store: card,
      sections: readSections(saved.draft_sections, store.id, "draft"),
      draft_version: saved.draft_version,
      draft_saved_at: saved.draft_saved_at,
      published: saved.published_at
        ? { at: saved.published_at, sections: readSections(saved.published_sections, store.id, "published") }
        : null,
      hidden_products: hiddenProducts(saved),
      unused_categories: saved.goods.unused_categories.map(({ id, slug, name, name_ar }) => ({
        id: String(id),
        slug,
        name,
        name_ar,
      })),
    },
  };
}
