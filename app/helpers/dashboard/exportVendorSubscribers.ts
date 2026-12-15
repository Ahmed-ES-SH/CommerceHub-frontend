import { hiddenPerson } from "@/app/helpers/dashboard/hidePeople";
import { subscribersOfScenario } from "@/app/helpers/dashboard/subscriberSamples";
import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { SubscriberFileRow } from "@/app/lib/dashboard/subscriberTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type ExportVendorSubscribersResult = ActionResult<SubscriberFileRow[], "FAILED">;

/** The one signature that the sample unsubscribe page accepts (verifyUnsubscribeLink.ts). */
const SAMPLE_SIGNATURE = "sample-signature";

/** The link has no language of its own: proxy.ts opens the visitor's. */
function unsubscribeUrl(storeSlug: string, email: string): string {
  const query = new URLSearchParams({ store: storeSlug, email, signature: SAMPLE_SIGNATURE });
  return `${window.location.origin}/unsubscribe?${query}`;
}

/*
  Every current subscriber for the CSV file, not only the page on screen
  (build notes 21).

  SWAP POINT: replace the body with GET /vendor/newsletter-subscribers/export.
  The server signs each link. A masked person has no link, because the link
  holds the email. Review state: "?mock=export-failed".
*/
export async function exportVendorSubscribers(
  storeSlug: string,
  scenario: string,
): Promise<ExportVendorSubscribersResult> {
  try {
    await mockLatency();
    if (scenario === "export-failed") return { ok: false, code: "FAILED" };
    const rows = subscribersOfScenario(scenario).map(({ email, subscribed_at }) => ({
      email,
      subscribed_at,
      unsubscribe_url: email === hiddenPerson.email ? "" : unsubscribeUrl(storeSlug, email),
    }));
    return { ok: true, data: rows };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
