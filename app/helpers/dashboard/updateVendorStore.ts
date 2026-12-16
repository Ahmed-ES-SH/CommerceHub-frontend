import { isFailedRequest } from "@/app/helpers/dashboard/isFailedRequest";
import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type UpdateVendorStoreCode = "STORE_SUSPENDED" | "FAILED";

export type UpdateVendorStoreInput = {
  name: string;
  description: string;
  photo: ImageChange;
  logo: ImageChange;
};

type ImageChange = {
  /** A new file, or null when the image stays or goes. */
  file: File | null;
  remove: boolean;
};

export type SavedVendorStore = {
  name: string;
  description: string;
  hero_image: { url: string } | null;
  logo: { urls: string } | null;
};

type Answer = ActionResult<SavedVendorStore, UpdateVendorStoreCode>;

/*
  Saves the details of the seller's store (build notes 8). The address is not
  part of it: it can't be changed. The API refuses a suspended store, whatever
  the page believed; the page answers with its read-only state.

  SWAP POINT: PATCH /vendor/store for the name and the description, and a
  multipart upload for the photo and the logo; the API answers the saved store
  with the addresses of the new images. The sample points them at the files in
  this browser, which keeps them until the tab is closed or reloaded. Review
  states: "?mock=save-failed" and "?mock=save-suspended".
*/
export async function updateVendorStore(
  input: UpdateVendorStoreInput,
  current: Pick<SavedVendorStore, "hero_image" | "logo">,
  scenario: string,
): Promise<Answer> {
  try {
    await mockLatency();
    if (scenario === "save-failed") return { ok: false, code: "FAILED" };
    if (scenario === "save-suspended") return { ok: false, code: "STORE_SUSPENDED" };
    const photoUrl = urlAfter(input.photo, current.hero_image?.url);
    const logoUrl = urlAfter(input.logo, current.logo?.urls);
    return {
      ok: true,
      data: {
        name: input.name,
        description: input.description,
        hero_image: photoUrl ? { url: photoUrl } : null,
        logo: logoUrl ? { urls: logoUrl } : null,
      },
    };
  } catch (error) {
    if (!isFailedRequest(error)) throw error;
    return { ok: false, code: "FAILED" };
  }
}

function urlAfter(change: ImageChange, currentUrl: string | undefined): string | null {
  if (change.file) return URL.createObjectURL(change.file);
  return change.remove ? null : (currentUrl ?? null);
}
