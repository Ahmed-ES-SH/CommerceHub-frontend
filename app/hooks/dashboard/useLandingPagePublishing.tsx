"use client";

import { useState } from "react";
import {
  canPublish,
  draftProblems,
  landingPageBarState,
} from "@/app/helpers/dashboard/landingPageBar";
import { sectionsEqual } from "@/app/helpers/dashboard/landingPageSections";
import { publishLandingPage } from "@/app/helpers/dashboard/publishLandingPage";
import { useLandingPageAutosave } from "@/app/hooks/dashboard/useLandingPageAutosave";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import type { DraftSection, LandingPage } from "@/app/lib/dashboard/landingPage";

/*
  What the server holds of the page (build notes 19): the saved draft and the
  published version, and the bar's state that follows from them. Publishing
  first saves what is on the page, because the API publishes its own draft.
*/
export function useLandingPagePublishing({
  page,
  sections,
  onPublished,
}: {
  page: LandingPage;
  sections: DraftSection[];
  /** Runs before the page shows the new state, while the pressed button is still there. */
  onPublished: () => void;
}) {
  const scenario = useMockScenario();
  const [published, setPublished] = useState(page.published);
  const [failedSections, setFailedSections] = useState<DraftSection[] | null>(null);
  const [publishing, setPublishing] = useState(false);

  const problems = draftProblems(sections);
  const { unsaved, savedAt, failed, saveNow } = useLandingPageAutosave({
    sections,
    savedAt: page.draft_saved_at,
    sendable: problems === null,
    paused: publishing,
    scenario,
  });

  // Content, not identity: a discarded draft is the published page again.
  const changed = published !== null && !sectionsEqual(sections, published.sections);

  const bar = landingPageBarState({
    problems,
    empty: sections.length === 0,
    publishing,
    saveFailed: failed,
    publishFailed: failedSections === sections,
    everPublished: published !== null,
    changed,
  });

  async function publish() {
    if (!canPublish(bar)) return;
    setPublishing(true);
    setFailedSections(null);
    // A save that fails here shows as "Your last changes aren't saved".
    if (await saveNow(sections)) {
      const answer = await publishLandingPage(scenario);
      if (answer.ok) {
        onPublished();
        // The published page is what was just published, for a later discard.
        setPublished({ at: answer.data.published_at, sections });
      } else {
        setFailedSections(sections);
      }
    }
    setPublishing(false);
  }

  return {
    bar,
    problems,
    published,
    /** Discard is offered for a published page that differs, and disabled while publishing. */
    discardable: published !== null && (publishing || changed),
    unsaved,
    savedAt,
    saveFailed: failed,
    publish,
  };
}
