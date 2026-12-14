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
  /** Only for a new option: a saved one changes through Adjust stock. */
  onHand?: number;
};

export type SaveProductInput = {
  mode: "new" | "edit";
  productId?: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  status: VendorProductStatus;
  versions: SaveProductVersionInput[];
  /** The development state switch (app/helpers/global/getMockScenario.ts). */
  scenario: string;
};

export type SavedProduct = {
  id: string;
  name: string;
  slug: string;
};

export type SaveProductResult =
  | ActionResult<SavedProduct, "FAILED">
  | { ok: false; code: "ADDRESS_TAKEN"; suggestion: string }
  | { ok: false; code: "SKU_TAKEN"; productName: string };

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
  the details, then a PATCH to .../variants/{variantId} for each version that
  changed. Versions that did not change are not sent, so they stay as they
  are. When one call fails, answer with its code: saving again repeats the
  same values, so a half-finished save is completed by the next one. The
  states are opened with "?mock=addressTaken", "?mock=skuTaken" and "?mock=saveFailed".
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
    return { ok: false, code: "SKU_TAKEN", productName: SAMPLE_OTHER_PRODUCT };
  }

  return {
    ok: true,
    data: {
      id: input.productId ?? "local-new",
      name: input.name.trim(),
      slug: input.slug.trim(),
    },
  };
}
