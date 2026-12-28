import type { LandingPageAnswer } from "@/app/helpers/dashboard/landingPageRequests";

/*
  What the answer to a save or a publish of the landing page means for the
  draft (contracts/vendor.md, Landing page).
*/

/** Why nothing is sent from this page any more. */
export type DraftHalt =
  /** PAGE_CHANGED: the draft was saved elsewhere since this page read it. */
  | "conflict"
  /** The store was suspended. */
  | "notWritable"
  /** The store on this page is no longer the seller's. */
  | "stale"
  /** A plain 403: the seller has no store any more. */
  | "gone";

export type DraftAnswer =
  | { kind: "stored"; version: number; savedAt: string | null; publishedAt: string | null }
  /** No usable answer: it may or may not have been stored. */
  | { kind: "lost" }
  /** Asked too often, so it was not processed. */
  | { kind: "wait"; seconds: number }
  /** 422, with the keys that Laravel named. */
  | { kind: "invalid"; fields: string[] }
  /** Any other refusal. */
  | { kind: "failed" }
  | { kind: "halt"; halt: DraftHalt };

const HALTS: Record<string, DraftHalt> = {
  PAGE_CHANGED: "conflict",
  STORE_NOT_WRITABLE: "notWritable",
  STORE_CHANGED: "stale",
  FORBIDDEN: "gone",
};

export function readDraftAnswer(answer: LandingPageAnswer): DraftAnswer {
  if (answer.kind === "ok") {
    const { draft_version, draft_saved_at, published_at } = answer.page;
    return { kind: "stored", version: draft_version, savedAt: draft_saved_at, publishedAt: published_at };
  }
  if (answer.kind === "failed") {
    const { failure } = answer;
    return failure.kind === "tooMany" ? { kind: "wait", seconds: failure.seconds } : { kind: "lost" };
  }
  if (answer.status >= 500) return { kind: "lost" };
  if (answer.status === 422) return { kind: "invalid", fields: answer.fields };
  return Object.hasOwn(HALTS, answer.code) ? { kind: "halt", halt: HALTS[answer.code] } : { kind: "failed" };
}
