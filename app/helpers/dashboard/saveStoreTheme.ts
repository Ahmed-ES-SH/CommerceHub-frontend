import { isFailedRequest } from "@/app/helpers/dashboard/isFailedRequest";
import type { StoreLook } from "@/app/helpers/dashboard/storeLook";
import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type SaveStoreThemeCode = "STORE_SUSPENDED" | "FAILED";

/*
  Saves the store's look, which is public at once (build notes 19). Only the
  chosen color and the typeface are sent; the other colors are worked out from
  them. The API refuses a suspended store, whatever the page believed.

  SWAP POINT: PATCH /api/vendor/store with the color and the typeface. Review
  states: "?mock=save-failed" and "?mock=save-suspended".
*/
export async function saveStoreTheme(
  look: StoreLook,
  scenario: string,
): Promise<ActionResult<StoreLook, SaveStoreThemeCode>> {
  try {
    await mockLatency();
    if (scenario === "save-failed") return { ok: false, code: "FAILED" };
    if (scenario === "save-suspended") return { ok: false, code: "STORE_SUSPENDED" };
    return { ok: true, data: look };
  } catch (error) {
    if (!isFailedRequest(error)) throw error;
    return { ok: false, code: "FAILED" };
  }
}
