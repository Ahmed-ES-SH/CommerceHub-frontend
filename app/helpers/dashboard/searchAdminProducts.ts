import { sendToBff } from "@/app/helpers/global/sendToBff";
import { adminFeaturedSearchAnswerSchema } from "@/app/lib/dashboard/adminFeaturedAnswerSchema";
import type { AdminFeaturedSearchAnswer } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Longer than /bff gives Laravel, so /bff's own answer arrives first. */
const TIMEOUT_MS = 15_000;

/**
 * One page of the products on sale whose name matches, from the browser. Null
 * when there is no usable answer; it does not throw.
 */
export async function searchAdminProducts(
  word: string,
  page: number,
  locale: Locale,
): Promise<AdminFeaturedSearchAnswer | null> {
  const query = new URLSearchParams({ q: word, page: String(page) });
  const path = `/bff/admin/products?${query}` as const;
  const answer = await sendToBff({ method: "GET", path, locale, timeoutMs: TIMEOUT_MS });
  if (answer.kind !== "ok") return null;
  const found = adminFeaturedSearchAnswerSchema.safeParse(answer.body);
  return found.success ? found.data : null;
}
