import { sendToBff, type BffAnswer, type BffRequest } from "@/app/helpers/global/sendToBff";
import { toApiSections } from "@/app/helpers/global/storePageMappers";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import { apiSavedPageAnswerSchema, type ApiSavedPage } from "@/app/lib/dashboard/landingPageSchemas";
import type { Locale } from "@/app/lib/global/locales";

/*
  The requests the landing page builder makes to /bff. Neither throws: a
  request that got no usable answer says why, and the caller decides what to
  do. Both name the store the page shows (STORE_CHANGED when it is no longer
  the seller's) and the draft version it last saw (PAGE_CHANGED when the draft
  was saved elsewhere since).
*/

/** Longer than /bff gives Laravel, so /bff's own answer arrives first. */
const REQUEST_TIMEOUT_MS = 15_000;

export type LandingPageAnswer =
  | { kind: "ok"; page: ApiSavedPage }
  | Exclude<BffAnswer, { kind: "ok" }>;

export type LandingPageTarget = { storeId: number; draftVersionSeen: number; locale: Locale };

async function pageAnswer(request: BffRequest): Promise<LandingPageAnswer> {
  const answer = await sendToBff({ ...request, timeoutMs: REQUEST_TIMEOUT_MS });
  if (answer.kind !== "ok") return answer;
  const parsed = apiSavedPageAnswerSchema.safeParse(answer.body);
  return parsed.success
    ? { kind: "ok", page: parsed.data.data }
    : { kind: "failed", failure: { kind: "unexpected" } };
}

/** PUT /bff/vendor/page/draft: replaces the whole draft. The public page doesn't change. */
export function saveLandingDraft(
  { storeId, draftVersionSeen, locale }: LandingPageTarget,
  sections: readonly DraftSection[],
): Promise<LandingPageAnswer> {
  const body = {
    store_id: storeId,
    draft_version_seen: draftVersionSeen,
    sections: toApiSections(sections),
  };
  return pageAnswer({ method: "PUT", path: "/bff/vendor/page/draft", body, locale });
}

/** POST /bff/vendor/page/publish: shoppers see the draft as it is saved. */
export function publishLandingDraft({
  storeId,
  draftVersionSeen,
  locale,
}: LandingPageTarget): Promise<LandingPageAnswer> {
  const body = { store_id: storeId, draft_version_seen: draftVersionSeen };
  return pageAnswer({ path: "/bff/vendor/page/publish", body, locale });
}
