import { LandingDraftSync } from "@/app/helpers/dashboard/landingDraftSync";
import type { DraftTransport, ServerPage } from "@/app/lib/dashboard/landingDraft";

/** This tab's drafts by store id: what was saved here, and a save still owed. */
const tabDrafts = new Map<number, LandingDraftSync>();

/**
  The draft a new visit of the builder works on: the one this tab already
  holds for the store, brought up to date with the page, or a fresh one. A
  halted draft is forgotten, and so is one of a store that can't be written.
*/
export function openLandingDraft(
  { storeId, writable }: { storeId: number; writable: boolean },
  page: ServerPage,
  transport: DraftTransport,
): LandingDraftSync {
  // On the server this memory would be shared by every visitor, so nothing is kept there.
  if (typeof window === "undefined") return new LandingDraftSync(page, transport);
  const known = tabDrafts.get(storeId);
  if (known && writable && !known.getView().halted) {
    known.resume(page);
    return known;
  }
  const opened = new LandingDraftSync(page, transport);
  tabDrafts.set(storeId, opened);
  return opened;
}
