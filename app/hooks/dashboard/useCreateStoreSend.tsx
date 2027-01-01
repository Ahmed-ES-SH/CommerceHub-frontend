"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { reloadStalePage } from "@/app/helpers/dashboard/reloadStalePage";
import { resendStore, type ResendInput, type SendStep } from "@/app/helpers/dashboard/resendStore";
import type { SendProblem } from "@/app/helpers/dashboard/sendProblem";
import { sendNewStore, type NewStore, type NewStoreOutcome } from "@/app/helpers/dashboard/sendNewStore";
import { useIsAhead } from "@/app/hooks/global/useIsAhead";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { announceSessionChange, refreshSession } from "@/app/lib/global/sessionStore";
import { clearStoreDraft } from "@/app/lib/global/storeDraftStore";
import { routes } from "@/app/lib/global/routes";

/** What the page says under the form about sending. */
export type SendNotice =
  /** A new store that wasn't opened. */
  | { kind: "problem"; problem: SendProblem }
  /** A new store that a shared demo account can't open. */
  | Extract<NewStoreOutcome, { kind: "demo" }>
  /** A rejected store that wasn't sent again, and the step that failed. */
  | { kind: "notSent"; step: SendStep; problem: SendProblem }
  /** Resends are used up. `afterSave` when this visit has just saved the changes. */
  | { kind: "resendLimit"; until: string; afterSave: boolean };

/** Until when the notice keeps the button off, if it does. */
function lockedUntil(notice: SendNotice | null): string | null {
  if (!notice) return null;
  if (notice.kind === "resendLimit") return notice.until;
  if (notice.kind === "demo") return null;
  return notice.problem.kind === "tooMany" ? notice.problem.until : null;
}

/* The account menu, here and in the other tabs, learns about the store. */
function tellTheSession() {
  announceSessionChange();
  refreshSession();
}

/*
  Sends a store and keeps the answer: under way, what went wrong, or how long
  to wait. A store that was sent takes the seller to Store settings.
*/
export function useCreateStoreSend(resubmitAvailableAt: string | null) {
  const t = useTranslation("createStore.actions");
  const locale = useLocale();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<SendNotice | null>(() =>
    resubmitAvailableAt
      ? { kind: "resendLimit", until: resubmitAvailableAt, afterSave: false }
      : null,
  );
  /** The send whose answer may still move the page. Read at once, so a second press finds it. */
  const underway = useRef<symbol | null>(null);
  /** Addresses whose send may have opened the store, whether or not the page heard of it. */
  const sentSlugsRef = useRef(new Set<string>());
  const lockEnd = lockedUntil(notice);
  const locked = useIsAhead(lockEnd);

  // When the seller leaves, Next.js only hides this page. A late answer must not bring them back.
  useLayoutEffect(
    () => () => {
      underway.current = null;
      setPending(false);
    },
    [],
  );

  function start(): symbol | null {
    if (underway.current || locked) return null;
    const attempt = Symbol("send");
    underway.current = attempt;
    setPending(true);
    setNotice(null);
    return attempt;
  }

  function stop(next: SendNotice | null) {
    underway.current = null;
    setPending(false);
    setNotice(next);
  }

  // The button stays off until the next page opens, so the store can't be sent twice.
  function openSettings(logo?: "failed") {
    router.replace(routes.vendor.settings(locale, { logo }));
  }

  async function sendNew(store: NewStore, onSlugTaken: (slug: string, suggestion: string | null) => void) {
    const attempt = start();
    if (!attempt) return;
    sentSlugsRef.current.add(store.slug);
    const outcome = await sendNewStore(store, locale);
    // Refused as someone else's address, so no store of this seller is there.
    if (outcome.kind === "slugTaken") sentSlugsRef.current.delete(store.slug);
    const hasStore = outcome.kind === "sent" || outcome.kind === "haveStore";
    if (hasStore) {
      clearStoreDraft();
      tellTheSession();
    }
    if (underway.current !== attempt) return;
    if (outcome.kind === "problem") return stop({ kind: "problem", problem: outcome.problem });
    if (outcome.kind === "demo") return stop(outcome);
    if (outcome.kind === "slugTaken") {
      stop(null);
      return onSlugTaken(outcome.slug, outcome.suggestion);
    }
    openSettings(outcome.kind === "sent" && outcome.logoFailed ? "failed" : undefined);
  }

  async function resend(input: Omit<ResendInput, "locale">, onImageRefused: () => void) {
    const attempt = start();
    if (!attempt) return;
    const outcome = await resendStore({ ...input, locale });
    if (outcome.kind === "sent") tellTheSession();
    if (outcome.kind === "gone") refreshSession();
    if (underway.current !== attempt) return;
    switch (outcome.kind) {
      case "sent":
        return openSettings();
      case "stale":
        // The button stays off while the page loads again.
        return reloadStalePage(t.stale);
      case "gone":
        // The notice stays only if the server still shows this form.
        stop({ kind: "notSent", step: "send", problem: { kind: "failed" } });
        return router.refresh();
      case "limit":
        return stop({ kind: "resendLimit", until: outcome.until, afterSave: true });
      case "notSent":
        stop(outcome);
        if (outcome.problem.kind === "image") onImageRefused();
    }
  }

  return {
    pending,
    locked,
    // A message about a wait goes when the wait is over.
    notice: lockEnd !== null && !locked ? null : notice,
    mayHaveOpened: (slug: string) => sentSlugsRef.current.has(slug),
    sendNew,
    resend,
  };
}
