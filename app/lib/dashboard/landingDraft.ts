import type { LandingPageAnswer } from "@/app/helpers/dashboard/landingPageRequests";
import type { DraftHalt } from "@/app/helpers/dashboard/landingDraftAnswer";
import type { RefusedPlace } from "@/app/helpers/dashboard/landingDraftRefusal";
import type { DraftSection, LandingPage } from "@/app/lib/dashboard/landingPage";

/** The requests of the builder on screen, in its page's language. */
export type DraftTransport = {
  save: (sections: DraftSection[], versionSeen: number) => Promise<LandingPageAnswer>;
  publish: (versionSeen: number) => Promise<LandingPageAnswer>;
};

/** The page as the server sent it. */
export type ServerPage = Pick<LandingPage, "sections" | "draft_version" | "draft_saved_at" | "published">;

/** The draft as the builder draws it. */
export type DraftView = {
  sections: DraftSection[];
  savedAt: string | null;
  published: LandingPage["published"];
  /** The draft differs from the published page. */
  changed: boolean;
  /** The server may not hold the draft as it stands here. */
  unsaved: boolean;
  /** The last send failed, and the draft is still owed. */
  saveFailed: boolean;
  refused: RefusedPlace[];
  /** The server refused this very draft, so it waits for a change. */
  blocked: boolean;
  publishing: boolean;
  publishFailed: boolean;
  /** Set once nothing is sent from this page any more. */
  halted: DraftHalt | null;
};
