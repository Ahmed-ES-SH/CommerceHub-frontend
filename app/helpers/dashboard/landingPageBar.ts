import { landingPageProblems, type LandingPageProblem } from "@/app/helpers/dashboard/landingPageProblems";
import type { DraftView } from "@/app/lib/dashboard/landingDraft";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";

/*
  The one state that the publish bar shows (build notes 19). Several can be
  true at once; the order below is what the seller must know first.
*/

/** The first section with a problem, and how many sections have one. */
export type DraftProblems = { count: number; section: DraftSection; problem: LandingPageProblem };

export type LandingPageBarState =
  | ({ kind: "problems" } & DraftProblems)
  /** Laravel refused the draft as it is; `section` is the one it named, if any. */
  | { kind: "refused"; section: DraftSection | null }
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

export function landingPageBarState(view: DraftView, problems: DraftProblems | null): LandingPageBarState {
  if (view.publishing) return { kind: "publishing" };
  if (problems) return { kind: "problems", ...problems };
  if (view.blocked) {
    const named = view.sections.find(({ id }) => view.refused.some((place) => place.sectionId === id));
    return { kind: "refused", section: named ?? null };
  }
  if (view.saveFailed) return { kind: "draftNotSaved" };
  if (view.sections.length === 0) return { kind: "empty" };
  if (view.publishFailed) return { kind: "publishFailed" };
  if (!view.published) return { kind: "neverPublished" };
  return { kind: view.changed ? "changed" : "published" };
}

export function canPublish({ kind }: LandingPageBarState): boolean {
  return kind === "changed" || kind === "neverPublished" || kind === "publishFailed";
}
