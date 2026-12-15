import { getLandingPage } from "@/app/helpers/dashboard/getLandingPage";
import type { StoreLook } from "@/app/helpers/dashboard/storeLook";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";
import type { NewsletterCtaSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  The store's saved look, and the goods and texts that the previews dress in
  it (build notes 19).

  SWAP POINT: GET /vendor/store for the store, and GET /vendor/page for the
  texts of its landing page. Review states: "?mock=middle-color" (a saved grey
  that had to be made darker), "?mock=dark-text" (dark text on the color),
  "?mock=arabic-name", "?mock=logo" (the sample store has none), "?mock=new"
  (waiting for review, without products or sections), "?mock=save-failed",
  "?mock=save-suspended" (the server refuses the save), and the shared
  "?mock=failed", "?mock=loading", "?mock=pending", "?mock=rejected" and
  "?mock=suspended" (read-only).
*/

export type StoreThemePage = {
  store: StoreCard;
  /** The saved choices. */
  look: StoreLook;
  /** What the store has on sale. */
  products: ProductCard[];
  /** The store's own texts, or null when its page has no such section. */
  heading: string | null;
  newsletter: NewsletterCtaSectionProps | null;
};

export type StoreThemeResult = { ok: true; page: StoreThemePage } | { ok: false };

/** What a review state changes about the sample store. */
function reviewStore(store: StoreCard, scenario: string): StoreCard {
  switch (scenario) {
    case "middle-color":
      return { ...store, theme: { ...store.theme, primary_color: "#7c7c7c" } };
    case "dark-text":
      return { ...store, theme: { ...store.theme, primary_color: "#e0a526" } };
    case "arabic-name":
      return { ...store, name: "إبريق النحاس" };
    case "new":
      return { ...store, product_count: 0 };
    case "logo":
      return { ...store, logo: { urls: "/small-logo.png" } };
    default:
      return store;
  }
}

export async function getStoreTheme(scenario: string): Promise<StoreThemeResult> {
  const outcome = await getLandingPage(scenario);
  if (!outcome.ok) return { ok: false };

  const { sections } = outcome.page;
  const store = reviewStore(outcome.page.store, scenario);
  const text = sections.find((section) => section.type === "text_image");
  const newsletter = sections.find((section) => section.type === "newsletter_cta");

  return {
    ok: true,
    page: {
      store,
      look: { color: store.theme.primary_color, face: store.theme.face },
      products: outcome.pageData.products,
      heading: text?.props.heading ?? null,
      newsletter: newsletter?.props ?? null,
    },
  };
}
