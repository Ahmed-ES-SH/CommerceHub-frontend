import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import type { ActionResult } from "@/app/lib/global/actionResult";
import { storeSectionPropsSchemas } from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  Saves the whole draft of the landing page (build notes 19).

  SWAP POINT: PUT /api/vendor/page/draft with `{ sections }`. The API refuses
  the whole draft over one wrong section, so the caller never sends one.
  Review state: "?mock=draft-not-saved" (every save fails, so change
  something first).
*/

type SavedDraft = { saved_at: string; sections: DraftSection[] };

/** The section as the API wants it: texts trimmed, empty optional ones null. */
function checkedSection(section: DraftSection): DraftSection {
  const props = storeSectionPropsSchemas[section.type].parse(section.props);
  return { ...section, props } as DraftSection;
}

export async function saveLandingPageDraft(
  draft: DraftSection[],
  scenario: string,
): Promise<ActionResult<SavedDraft, "FAILED">> {
  try {
    const sections = draft.map(checkedSection);
    await mockLatency();
    if (scenario === "draft-not-saved") return { ok: false, code: "FAILED" };
    return { ok: true, data: { saved_at: new Date().toISOString(), sections } };
  } catch {
    // A request that throws (no network, a broken answer) is a failed save too.
    return { ok: false, code: "FAILED" };
  }
}
