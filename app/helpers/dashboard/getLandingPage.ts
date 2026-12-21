import { scenarioFails } from "@/app/helpers/dashboard/vendorScenarioGate";
import { vendorStoreCard } from "@/app/helpers/dashboard/vendorIndex";
import { reviewDraft, sampleDraft } from "@/app/helpers/dashboard/landingPageReviewStates";
import { getStorePageData } from "@/app/helpers/website/getStorePageData";
import type { DraftSection, HiddenProduct, LandingPage } from "@/app/lib/dashboard/landingPage";
import { copperKettleProducts } from "@/app/lib/dashboard/mockData/copperKettleProducts";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import { mockCategories } from "@/app/lib/global/mockData";
import { storePages } from "@/app/lib/global/mockData/storePages";
import type { CategoryRef, StoreCard } from "@/app/lib/global/catalogTypes";
import { isSectionType, storeSectionPropsSchemas } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

/*
  The seller's landing page: the draft of the sections and the version
  shoppers see.

  SWAP POINT: GET /vendor/page. It must send the published sections too, not
  only their ids, so "Discard changes" can put the draft back. The sample
  draft is Copper Kettle's published page (storePages.ts), read through each
  section's own schema, so the builder shows what the API sends. States whose
  draft has no special change swap the FAQ and Text and image sections, so
  there is something to discard and publish; "?mock=published" keeps the
  published order. Review states: "?mock=empty" and
  "?mock=new" (no sections, never published; a new store has no products
  either), "?mock=full" (20 sections, with 8 products and 20 questions),
  "?mock=never-published" (sections, but never published), "?mock=published"
  (nothing to publish; the plain page has changes that aren't published),
  "?mock=section-errors" (the newsletter has no button label),
  "?mock=draft-not-saved" (every save fails, so change something first),
  "?mock=publish-failed" (every publish fails, so press "Publish"),
  "?mock=photo-deleted" (the hero and the first text name a photo that is
  gone), "?mock=product-gone" (a featured product is archived and another one
  deleted), "?mock=category-gone" (a chosen category that the store has no
  product in), "?mock=no-photos" (no product has a photo), and the shared
  "?mock=failed", "?mock=loading", "?mock=pending" and "?mock=rejected" (a
  store that isn't approved, never published) and "?mock=suspended"
  (read-only). The sample draft's time is invented (build notes 19).
*/

/** 3:40 PM and 3:42 PM in Cairo, the times that build notes 19 show. */
const SAMPLE_SAVED_AT = "2026-12-12T13:40:00Z";
const SAMPLE_PUBLISHED_AT = "2026-12-12T13:42:00Z";

/** A store that was never approved has not published in the sample either. */
const NEVER_PUBLISHED_SCENARIOS = ["never-published", "pending", "rejected"];

/** States whose draft has its own change, so it is not also swapped. */
const SPECIAL_DRAFT_SCENARIOS = [
  "empty",
  "new",
  "full",
  "section-errors",
  "photo-deleted",
  "product-gone",
  "category-gone",
  "no-photos",
];

export type LandingPageResult =
  | { ok: true; page: LandingPage; pageData: StorePageData }
  | { ok: false };

type RawSection = { id: string; type: string; props: unknown };

/** The demo store's sections, typed and checked. A section that fails is skipped. */
function draftFrom(raw: readonly RawSection[]): DraftSection[] {
  return raw.flatMap((section): DraftSection[] => {
    if (!isSectionType(section.type)) return [];
    const parsed = storeSectionPropsSchemas[section.type].safeParse(section.props);
    if (!parsed.success) return [];
    return [{ id: section.id, type: section.type, props: parsed.data } as DraftSection];
  });
}

/** The chosen products that the store still has but doesn't show, such as an archived one. */
function hiddenProducts(sections: DraftSection[]): HiddenProduct[] {
  const chosen = new Set(
    sections.flatMap((section) =>
      section.type === "featured_products" ? section.props.product_ids : [],
    ),
  );
  return copperKettleProducts()
    .filter((product) => product.status !== "active" && chosen.has(product.id))
    .map(({ id, name, images, icon }) => ({ id, name, image: images[0] ?? null, icon }));
}

/** The chosen categories that the store has no active product in. */
async function unusedCategories(
  sections: DraftSection[],
  pageData: StorePageData,
): Promise<CategoryRef[]> {
  const used = new Set(pageData.categories.map((category) => category.id));
  const chosen = new Set(
    sections.flatMap((section) =>
      section.type === "categories_grid" ? section.props.category_ids : [],
    ),
  );
  // The store's products are samples, so their category ids are too; change both together.
  const tree = mockCategories;
  return tree
    .flatMap((parent) => parent.children)
    .filter((category) => chosen.has(category.id) && !used.has(category.id));
}

/** What the store has to show in a review state: a new store has no products yet. */
function reviewGoods(pageData: StorePageData, scenario: string): StorePageData {
  if (scenario === "new") return { products: [], categories: [], photos: [] };
  return scenario === "no-photos" ? { ...pageData, photos: [] } : pageData;
}

/** GET /vendor/page: the store, its draft, the published ids and its goods. */
export async function getLandingPage(scenario: string): Promise<LandingPageResult> {
  if (await scenarioFails(scenario)) return { ok: false };

  const card = vendorStoreCard();
  const page = storePages[card.slug];
  const store: StoreCard = { ...card, status: vendorState(scenario).status };
  const pageData = reviewGoods(await getStorePageData(store.slug), scenario);
  const publishedSections = draftFrom(page.sections);
  const draft = reviewDraft(publishedSections, scenario, pageData.products);
  const sections =
    scenario === "published" || SPECIAL_DRAFT_SCENARIOS.includes(scenario)
      ? draft
      : sampleDraft(draft);
  const neverPublished = sections.length === 0 || NEVER_PUBLISHED_SCENARIOS.includes(scenario);

  return {
    ok: true,
    pageData,
    page: {
      store,
      sections,
      draft_saved_at: scenario === "new" ? null : SAMPLE_SAVED_AT,
      published: neverPublished
        ? null
        : {
            at: scenario === "published" ? SAMPLE_PUBLISHED_AT : page.published_at,
            sections: publishedSections,
          },
      hidden_products: hiddenProducts(sections),
      unused_categories: await unusedCategories(sections, pageData),
    },
  };
}
