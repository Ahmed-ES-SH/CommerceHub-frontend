import type { SellerStoreFailure } from "@/app/helpers/dashboard/getSellerStore";
import { getSellerStorePage } from "@/app/helpers/dashboard/getSellerStorePage";
import { storeLookOf, type StoreLook } from "@/app/helpers/dashboard/storeLook";
import { toDraftSections } from "@/app/helpers/global/storePageMappers";
import { toProductCard } from "@/app/helpers/website/catalogMappers";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { NewsletterCtaSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  The store's saved look (GET /vendor/store), and the goods and texts that the
  previews dress in it (build notes 19), from its landing page's draft
  (GET /vendor/page).
*/

export type StoreThemePage = {
  storeId: number;
  store: StoreCard;
  /** The saved choices. */
  look: StoreLook;
  /** What the store has on sale. */
  products: ProductCard[];
  /** The store's own texts, or null when its page has no such section. */
  heading: string | null;
  newsletter: NewsletterCtaSectionProps | null;
};

export type StoreThemeResult = { kind: "ok"; page: StoreThemePage } | SellerStoreFailure;

/*
  Both reads have to arrive. Without the store's goods the previews would say
  that it sells nothing, so that is a failed load too.
*/
export async function getStoreTheme(locale: Locale): Promise<StoreThemeResult> {
  const read = await getSellerStorePage(locale);
  if (read.kind !== "ok") return read;

  const { store, card, saved } = read;
  const sections = toDraftSections(saved.draft_sections);
  const text = sections.find((section) => section.type === "text_image");
  const newsletter = sections.find((section) => section.type === "newsletter_cta");

  return {
    kind: "ok",
    page: {
      storeId: store.id,
      store: card,
      look: storeLookOf(store),
      products: saved.goods.products.map(toProductCard),
      heading: text?.props.heading ?? null,
      newsletter: newsletter?.props ?? null,
    },
  };
}
