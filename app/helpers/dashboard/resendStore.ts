import {
  storeTextChanges,
  type SavedStore,
  type StoreEdits,
} from "@/app/helpers/dashboard/savedStore";
import { secondsFromNow, sendProblemOf, type SendProblem } from "@/app/helpers/dashboard/sendProblem";
import {
  askOwnStore,
  resubmitStore,
  saveStoreLogo,
  updateStore,
  type StoreAnswer,
} from "@/app/helpers/dashboard/storeRequests";
import type { ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";
import type { Locale } from "@/app/lib/global/locales";

/*
  Sending a rejected store again: the texts and the look, then the logo, and
  only then the resend, because only a few resends are allowed in a day (plan
  05, D8). A step that fails stops the rest.
*/

export type SendStep = "texts" | "logo" | "send";

export type ResendOutcome =
  /** Waiting for review, or already sent or decided from another tab. */
  | { kind: "sent" }
  /** The store is gone or suspended: the server decides what the page shows. */
  | { kind: "gone" }
  /** The page is older than the store: that one was deleted and another opened. */
  | { kind: "stale" }
  /** The changes are saved; resends are used up until then. */
  | { kind: "limit"; until: string }
  | { kind: "notSent"; step: SendStep; problem: SendProblem };

export type ResendInput = {
  edits: StoreEdits;
  saved: SavedStore;
  locale: Locale;
  /** Called after each save that went through, so pressing again doesn't repeat it. */
  onSaved: (store: ApiVendorStore, step: "texts" | "logo") => void;
};

type Refusal = Exclude<StoreAnswer, { kind: "ok" }>;

function stoppedAt(step: SendStep, answer: Refusal): ResendOutcome {
  if (answer.kind === "failed") return { kind: "notSent", step, problem: sendProblemOf(answer.failure) };
  if (answer.code === "STORE_CHANGED") return { kind: "stale" };
  if (answer.status === 403) return { kind: "gone" };
  const imageRefused = step === "logo" && answer.fields.includes("logo");
  return { kind: "notSent", step, problem: { kind: imageRefused ? "image" : "failed" } };
}

/* A resend without a usable answer may still have gone through. */
async function resubmit(storeId: number, locale: Locale): Promise<ResendOutcome> {
  const answer = await resubmitStore(storeId, locale);
  if (answer.kind === "ok") return { kind: "sent" };
  if (answer.kind === "refused") {
    // Any other 409: it is no longer rejected, so another tab sent it or it was decided.
    const alreadySent = answer.status === 409 && answer.code !== "STORE_CHANGED";
    return alreadySent ? { kind: "sent" } : stoppedAt("send", answer);
  }
  const own = await askOwnStore(locale);
  if (own.kind === "noAnswer") return { kind: "notSent", step: "send", problem: { kind: "offline" } };
  if (!own.store) return { kind: "gone" };
  if (own.store.id !== storeId) return { kind: "stale" };
  if (own.store.status !== "rejected") return { kind: "sent" };
  if (answer.failure.kind === "tooMany") {
    return { kind: "limit", until: secondsFromNow(answer.failure.seconds) };
  }
  return stoppedAt("send", answer);
}

export async function resendStore(input: ResendInput): Promise<ResendOutcome> {
  const { edits, saved, locale, onSaved } = input;

  const changes = storeTextChanges(edits, saved);
  if (changes) {
    const answer = await updateStore(saved.id, changes, locale);
    if (answer.kind !== "ok") return stoppedAt("texts", answer);
    onSaved(answer.store, "texts");
  }

  const logo = await saveStoreLogo(edits, saved, locale);
  if (logo) {
    if (logo.kind !== "ok") return stoppedAt("logo", logo);
    onSaved(logo.store, "logo");
  }

  return resubmit(saved.id, locale);
}
