import { landingPageProblems, type LandingPageProblem } from "@/app/helpers/dashboard/landingPageProblems";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";

/*
  The one state that the publish bar shows (build notes 19). Several can be
  true at once; the order below is what the seller must know first.
*/

/** The first section with a problem, and how many sections have one. */
export type DraftProblems = { count: number; section: DraftSection; problem: LandingPageProblem };

export type LandingPageBarState =
  | ({ kind: "problems" } & DraftProblems)
  | {
      kind:
        | "publishing"
        | "draftNotSaved"
        | "empty"
        | "publishFailed"
        | "neverPublished"
        | "changed"
        | "published";
    };

/** Every section counts, also one whose messages the seller doesn't see yet. */
export function draftProblems(sections: DraftSection[]): DraftProblems | null {
  const wrong = sections.flatMap((section) => {
    const [problem] = landingPageProblems(section);
    return problem ? [{ section, problem }] : [];
  });
  return wrong.length > 0 ? { count: wrong.length, ...wrong[0] } : null;
}

export function landingPageBarState(page: {
  problems: DraftProblems | null;
  empty: boolean;
  publishing: boolean;
  saveFailed: boolean;
  publishFailed: boolean;
  everPublished: boolean;
  /** Whether the draft differs from what was published last. */
  changed: boolean;
}): LandingPageBarState {
  if (page.publishing) return { kind: "publishing" };
  if (page.problems) return { kind: "problems", ...page.problems };
  if (page.saveFailed) return { kind: "draftNotSaved" };
  if (page.empty) return { kind: "empty" };
  if (page.publishFailed) return { kind: "publishFailed" };
  if (!page.everPublished) return { kind: "neverPublished" };
  return { kind: page.changed ? "changed" : "published" };
}

export function canPublish({ kind }: LandingPageBarState): boolean {
  return kind === "changed" || kind === "neverPublished" || kind === "publishFailed";
}
