import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type UpdateVendorStoreCode = "STORE_SUSPENDED" | "FAILED";

export type UpdateVendorStoreInput = {
  name: string;
  description: string;
  /** A new file, or null when the logo stays or goes. */
  logoFile: File | null;
  removeLogo: boolean;
};

export type SavedVendorStore = {
  name: string;
  description: string;
  logo: { urls: string } | null;
};

type Answer = ActionResult<SavedVendorStore, UpdateVendorStoreCode>;

/*
  Saves the details of the seller's store (build notes 8). The address is not
  part of it: it can't be changed. The API refuses a suspended store, whatever
  the page believed; the page answers with its read-only state.

  SWAP POINT: PATCH /vendor/store for the name and the description, and a
  multipart upload for the logo; the API answers the saved store with the
  address of the new logo. The sample points the logo at the file in this
  browser. Review states: "?mock=save-failed" and "?mock=save-suspended".
*/
export async function updateVendorStore(
  input: UpdateVendorStoreInput,
  currentLogo: SavedVendorStore["logo"],
  scenario: string,
): Promise<Answer> {
  try {
    await mockLatency();
    if (scenario === "save-failed") return { ok: false, code: "FAILED" };
    if (scenario === "save-suspended") return { ok: false, code: "STORE_SUSPENDED" };
    return { ok: true, data: { name: input.name, description: input.description, logo: logoAfter(input, currentLogo) } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}

function logoAfter(input: UpdateVendorStoreInput, current: SavedVendorStore["logo"]): SavedVendorStore["logo"] {
  if (input.logoFile) return { urls: URL.createObjectURL(input.logoFile) };
  return input.removeLogo ? null : current;
}
