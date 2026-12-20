import { checkStoreSlug } from "@/app/helpers/dashboard/checkStoreSlug";
import { SAMPLE_STORE_ID } from "@/app/helpers/global/sellerHome";
import { SAMPLE_STORE_RETRY_AT } from "@/app/lib/dashboard/vendorConstants";
import type { SessionStore } from "@/app/lib/global/me";
import { getSessionSnapshot, patchSessionInMemory } from "@/app/lib/global/sessionStore";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  Sends the store of a seller for review (build notes 08). The store waits
  for the review team; the account menu learns about it right away.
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
  | { ok: true; data: SessionStore }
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

  // The sample store waits for the review team in this tab, until the page reloads.
  const session = getSessionSnapshot();
  const current = session.status === "signedIn" ? session.me.store : null;
  const store: SessionStore = {
    id: current?.id ?? SAMPLE_STORE_ID,
    slug: input.slug.trim(),
    name: input.name.trim(),
    status: "pending",
    can_sell: false,
    rejection_reason: null,
  };
  patchSessionInMemory((me) => ({ ...me, store }));
  return { ok: true, data: store };
}
