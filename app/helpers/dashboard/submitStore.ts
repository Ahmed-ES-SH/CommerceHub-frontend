import { checkStoreSlug } from "@/app/helpers/dashboard/checkStoreSlug";
import { SAMPLE_STORE_RETRY_AT } from "@/app/lib/dashboard/vendorConstants";
import { setSessionStore } from "@/app/lib/global/mockSession";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  Sends the store of a seller for review (build notes 08). The store waits
  for the review team; the seller's session learns about it right away.
*/

export type SubmitStoreInput = {
  name: string;
  slug: string;
  description: string;
  color: string;
  face: StoreFaceId;
  photo: File | null;
  logo: File | null;
  /** True when the seller fixes a store that was rejected. */
  resending: boolean;
  /** The development state switch (app/helpers/global/getMockScenario.ts). */
  scenario: string;
};

export type SubmitStoreResult =
  | { ok: true; data: { id: string; slug: string; name: string } }
  | { ok: false; code: "COULD_NOT_SEND" | "SLUG_TAKEN" }
  | { ok: false; code: "TOO_MANY_TRIES"; retry_at: string };

const SEND_LATENCY_MS = 700;

/*
  SWAP POINT for the BFF (research R3): replace the body with a POST to the
  Next.js store Route Handler, which sends the name, the address, the
  description, the photo, the logo, the color and the typeface to Laravel's
  POST /api/stores, and answers with the new store. A store that was
  rejected is sent again with PATCH /api/vendor/store. The states are opened
  with "?mock=sendFailed" and "?mock=tooMany".
*/
export async function submitStore(input: SubmitStoreInput): Promise<SubmitStoreResult> {
  await new Promise((resolve) => setTimeout(resolve, SEND_LATENCY_MS));
  if (input.scenario === "sendFailed") return { ok: false, code: "COULD_NOT_SEND" };
  if (input.scenario === "tooMany" && input.resending) {
    return { ok: false, code: "TOO_MANY_TRIES", retry_at: SAMPLE_STORE_RETRY_AT };
  }

  if (!input.resending) {
    const availability = await checkStoreSlug(input.slug, input.scenario);
    if (availability.status === "taken") return { ok: false, code: "SLUG_TAKEN" };
  }

  const store = { id: "local-new", slug: input.slug.trim(), name: input.name.trim() };
  // The seller's store waits for the review team from now on.
  setSessionStore({ ...store, status: "pending" });
  return { ok: true, data: store };
}
