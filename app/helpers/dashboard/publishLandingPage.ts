import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { ActionResult } from "@/app/lib/global/actionResult";

/*
  Makes the saved draft the page that shoppers see (build notes 19).

  SWAP POINT: POST /api/vendor/page/publish. It has no body: the API
  publishes the draft it holds, so the caller saves first. Review state:
  "?mock=publish-failed" (every publish fails).
*/
export async function publishLandingPage(
  scenario: string,
): Promise<ActionResult<{ published_at: string }, "FAILED">> {
  try {
    await mockLatency();
    if (scenario === "publish-failed") return { ok: false, code: "FAILED" };
    return { ok: true, data: { published_at: new Date().toISOString() } };
  } catch {
    // A request that throws (no network, a broken answer) is a failed publish too.
    return { ok: false, code: "FAILED" };
  }
}
