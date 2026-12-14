import { isTakenSlug, nextFreeSlug } from "@/app/helpers/dashboard/storeSlug";
import { STORE_SLUG_MAX, STORE_SLUG_PATTERN } from "@/app/lib/dashboard/createStoreSchema";

/*
  Is the web address free? The API has no check while typing (build notes 08),
  so this one answers for it.
*/

export type SlugAvailability = "free" | "taken" | "notAllowed";

export type SlugCheck = {
  status: SlugAvailability;
  /** The address to try instead when the typed one is taken. */
  suggestion: string | null;
};

const CHECK_LATENCY_MS = 350;

/*
  SWAP POINT: replace the body with a GET to the Next.js Route Handler that
  asks Laravel whether the address is taken, and answers with the address
  that is free. The states are opened with "?mock=slugTaken".
*/
export async function checkStoreSlug(slug: string, scenario: string): Promise<SlugCheck> {
  const trimmed = slug.trim();
  if (!trimmed || trimmed.length > STORE_SLUG_MAX || !STORE_SLUG_PATTERN.test(trimmed)) {
    return { status: "notAllowed", suggestion: null };
  }
  await new Promise((resolve) => setTimeout(resolve, CHECK_LATENCY_MS));
  if (scenario === "slugTaken" || isTakenSlug(trimmed)) {
    return { status: "taken", suggestion: nextFreeSlug(trimmed) };
  }
  return { status: "free", suggestion: null };
}
