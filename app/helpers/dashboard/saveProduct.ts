import type { ActionResult } from "@/app/lib/global/actionResult";
import type { VendorProductStatus } from "@/app/lib/dashboard/vendorTypes";

/*
  Saves the product form (build notes 6). A new product is created and a
  saved one updated; the seller's typed values only leave the browser here,
  so the address and SKU conflicts are the server's answer, never a guess.
*/

export type SaveProductVersionInput = {
  id?: string;
  sku: string;
  priceCents: number | null;
  compareAtPriceCents: number | null;
  /** The API's shape: { Size: "Small" }. Empty when the product has one version. */
  attributes: Record<string, string>;
  status: "active" | "archived";
  /** Its place in the list. */
  position: number;
  /** Only for a new option: a saved one changes through Adjust stock. */
  onHand?: number;
};

export type SaveProductPhotoInput = {
  id: string;
  /** Its place in the list: 0 is the main photo. */
  sortOrder: number;
  altText: string;
};

export type SaveProductInput = {
  mode: "new" | "edit";
  productId?: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  status: VendorProductStatus;
  photos: SaveProductPhotoInput[];
  versions: SaveProductVersionInput[];
  /** The development state switch (app/helpers/global/getMockScenario.ts). */
  scenario: string;
};

export type SavedProduct = {
  id: string;
  name: string;
  slug: string;
  /** The id of every version, in the order they were sent. */
  versionIds: string[];
};

export type SaveProductResult =
  | ActionResult<SavedProduct, "FAILED">
  | { ok: false; code: "ADDRESS_TAKEN"; suggestion: string }
  | { ok: false; code: "SKU_TAKEN"; productName: string; sku: string };

const SAVE_LATENCY_MS = 700;
const SAMPLE_OTHER_PRODUCT = "Ramen bowl";

/** The address to try instead when the typed one is taken. */
function nextFreeSlug(slug: string): string {
  const match = /^(.*)-(\d+)$/.exec(slug);
  const stem = match ? match[1] : slug;
  const number = match ? Number(match[2]) + 1 : 2;
  return `${stem}-${number}`;
}

/*
  SWAP POINT for the BFF: a new product is one POST to /api/vendor/products
  with its versions. A saved one is a PATCH to /api/vendor/products/{id} for
  the details, then one call for each version in `versions`: a saved version
  (with an id) is a PATCH to .../variants/{variantId} with its attributes,
  position and status, and a new one is a POST to .../variants. Send the
  archived ones first, so their combinations and their places in the limit of
  50 are free for the others. The API never archives the last active version of
  a product on sale, so when no saved version stays active, one new version
  goes before them. When one call fails, answer with its code: saving again
  repeats the same values, so a half-finished save is completed by the next
  one. Only a POST can't be repeated, so a failed answer must not lose the ids
  of the versions it did create.

  The photos are uploaded before this (uploadProductPhoto.ts), so `photos` is
  the list as it should be: a changed place is a PATCH to .../images/{imageId}
  with sort_order, a changed altText the same call with alt_text, and a photo no
  longer in the list is a DELETE to .../images/{imageId}. The states are opened
  with "?mock=addressTaken", "?mock=skuTaken" and "?mock=saveFailed".
*/
export async function saveProduct(input: SaveProductInput): Promise<SaveProductResult> {
  await new Promise((resolve) => setTimeout(resolve, SAVE_LATENCY_MS));

  if (input.scenario === "saveFailed") return { ok: false, code: "FAILED" };
  if (input.scenario === "addressTaken") {
    return {
      ok: false,
      code: "ADDRESS_TAKEN",
      suggestion: nextFreeSlug(input.slug.trim()),
    };
  }
  if (input.scenario === "skuTaken") {
    return {
      ok: false,
      code: "SKU_TAKEN",
      productName: SAMPLE_OTHER_PRODUCT,
      sku: input.versions[0]?.sku ?? "",
    };
  }

  return {
    ok: true,
    data: {
      id: input.productId ?? "local-new",
      name: input.name.trim(),
      slug: input.slug.trim(),
      versionIds: input.versions.map(
        (version, index) => version.id ?? `local-${Date.now()}-${index}`,
      ),
    },
  };
}
