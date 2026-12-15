import { MAX_LANDING_SECTIONS, type DraftSection } from "@/app/lib/dashboard/landingPage";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

/*
  The sample drafts behind the builder's "?mock=" names, which
  getLandingPage.ts lists.

  SWAP POINT: goes when GET /vendor/page sends the draft.
*/

/** A key that names none of the store's photos. */
const DELETED_PHOTO_KEY = "deleted-photo";

/** The sample store's archived product (copperKettleProducts.ts), and one it no longer has. */
const GONE_PRODUCT_IDS = ["316", "deleted-product"];

/** Knitwear: a category that the sample store has nothing in. */
const UNUSED_CATEGORY_ID = "11";

/** One section at the most it can hold: 8 products, or 20 questions. */
function filledSection(section: DraftSection, products: ProductCard[]): DraftSection {
  if (section.type === "featured_products") {
    const ids = products.map((product) => product.id);
    const limit = storeSectionLimits.featured_products.product_ids;
    return { ...section, props: { ...section.props, product_ids: ids.slice(0, limit) } };
  }
  if (section.type === "faq") {
    const { items } = section.props;
    const full = Array.from(
      { length: storeSectionLimits.faq.items },
      (_, index) => items[index % items.length],
    );
    return { ...section, props: { ...section.props, items: full } };
  }
  return section;
}

/** The sections repeated with fresh ids until the page holds the most it can. */
function fullPage(sections: DraftSection[], products: ProductCard[]): DraftSection[] {
  if (sections.length === 0) return sections;
  return Array.from({ length: MAX_LANDING_SECTIONS }, (_, index) => {
    const source = filledSection(sections[index % sections.length], products);
    return { ...source, id: `full-${index + 1}` };
  });
}

/** The states of the forms, which a page the API just accepted never holds. */
function reviewSection(section: DraftSection, scenario: string): DraftSection {
  if (scenario === "section-errors" && section.type === "newsletter_cta") {
    return { ...section, props: { ...section.props, button_label: "" } };
  }
  if (scenario === "photo-deleted" && section.type === "hero") {
    return { ...section, props: { ...section.props, image_key: DELETED_PHOTO_KEY } };
  }
  if (scenario === "photo-deleted" && section.type === "text_image" && section.props.image_key) {
    return { ...section, props: { ...section.props, image_key: DELETED_PHOTO_KEY } };
  }
  if (scenario === "no-photos" && section.type === "text_image") {
    return { ...section, props: { ...section.props, image_key: null } };
  }
  if (scenario === "product-gone" && section.type === "featured_products") {
    const [first, ...others] = section.props.product_ids;
    return {
      ...section,
      props: { ...section.props, product_ids: [first, ...GONE_PRODUCT_IDS, ...others] },
    };
  }
  if (scenario === "category-gone" && section.type === "categories_grid") {
    const category_ids = [...section.props.category_ids, UNUSED_CATEGORY_ID];
    return { ...section, props: { ...section.props, category_ids } };
  }
  return section;
}

/** The published sections as the draft of one review state. */
export function reviewDraft(
  published: DraftSection[],
  scenario: string,
  products: ProductCard[],
): DraftSection[] {
  if (scenario === "empty" || scenario === "new") return [];
  if (scenario === "full") return fullPage(published, products);
  return published.map((section) => reviewSection(section, scenario));
}
