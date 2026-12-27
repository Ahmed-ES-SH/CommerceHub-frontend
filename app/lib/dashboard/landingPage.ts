import type { CategoryRef, ImageResource, StoreCard } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";
import type {
  StoreSectionPropsByType,
  StoreSectionType,
} from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  The landing page builder's draft (data-model.md, Landing page section):
  the same `{ id, type, props }` list the storefront renders, but a draft may
  hold texts that are empty or too long. Only the props schemas judge them,
  so the builder never blocks a seller from typing.
*/

/** One section of the draft, typed by its own props. */
export type DraftSection = {
  [K in StoreSectionType]: {
    id: string;
    type: K;
    props: StoreSectionPropsByType[K];
  };
}[StoreSectionType];

/** Build notes 19: every type may be used more than once, up to this many. */
export const MAX_LANDING_SECTIONS = 20;

/** The eight types, in the order the picker shows them (build notes 19). */
export const LANDING_SECTION_TYPES: readonly StoreSectionType[] = [
  "hero",
  "featured_products",
  "categories_grid",
  "banner",
  "text_image",
  "faq",
  "newsletter_cta",
  "product_grid",
];

/**
  Where the focus goes after a change: a moved section's arrow, a removed
  section's row, the add button when nothing is left, or a new section's
  panel, or the publish bar's title once its button is gone.
*/
export type LandingPageFocus =
  | { kind: "move"; id: string; direction: "up" | "down" }
  | { kind: "row"; id: string }
  | { kind: "add" }
  | { kind: "panel"; id: string }
  | { kind: "remove" }
  | { kind: "bar" };

/** A chosen product that shoppers can't see, such as an archived one. */
export type HiddenProduct = {
  id: string;
  name: string;
  image: ImageResource | null;
  icon: ProductIconName;
};

/** The seller's page: the draft, and the version shoppers see, if any. */
export type LandingPage = {
  /** The number the writes name the store by. */
  storeId: number;
  store: StoreCard;
  sections: DraftSection[];
  /** Names this draft to the next save, which fails if it was saved elsewhere since. */
  draft_version: number;
  /** When the server last saved the draft; null before the first save. */
  draft_saved_at: string | null;
  /** The version shoppers see, with its sections so a draft can go back to it. */
  published: { at: string; sections: DraftSection[] } | null;
  /** The draft's products that shoppers can't see. One that was deleted is not here. */
  hidden_products: HiddenProduct[];
  /** The draft's categories in which the store has no active product. */
  unused_categories: CategoryRef[];
};
