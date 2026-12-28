import type { ActionResult } from "@/app/lib/global/actionResult";
import { refreshSession } from "@/app/lib/global/sessionStore";

/*
  The CSV file of everyone who is subscribed, as Laravel wrote it (build notes
  21). It is not read as text, which would drop the mark Excel needs, so this
  asks /bff itself instead of going through sendToBff.
*/

/** Longer than the route's own limit, so its answer arrives first. It covers the file too. */
const EXPORT_TIMEOUT_MS = 35_000;

type SubscribersExport = {
  /** Byte for byte what the server sent. */
  file: Blob;
  /** The people in the file, or null when the answer doesn't say. */
  count: number | null;
};

export type ExportVendorSubscribersResult = ActionResult<SubscribersExport, "FAILED">;

const FAILED = { ok: false, code: "FAILED" } as const;

function subscriberCount(headers: Headers): number | null {
  const sent = headers.get("x-subscriber-count") ?? "";
  return /^\d+$/.test(sent) ? Number(sent) : null;
}

/** GET /bff/vendor/newsletter-subscribers/export. */
export async function exportVendorSubscribers(): Promise<ExportVendorSubscribersResult> {
  try {
    const response = await fetch("/bff/vendor/newsletter-subscribers/export", {
      cache: "no-store",
      signal: AbortSignal.timeout(EXPORT_TIMEOUT_MS),
    });
    // The session is over: asking again lets SessionWatch send the person to sign in.
    if (response.status === 401) refreshSession();
    const type = response.headers.get("content-type")?.toLowerCase() ?? "";
    if (!response.ok || !type.startsWith("text/csv")) return FAILED;
    // Fails when the file breaks off, so half a file is never saved.
    const file = await response.blob();
    return { ok: true, data: { file, count: subscriberCount(response.headers) } };
  } catch {
    return FAILED;
  }
}
