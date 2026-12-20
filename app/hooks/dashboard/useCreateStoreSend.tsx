"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { CreateStoreMode } from "@/app/hooks/dashboard/useCreateStoreForm";
import { isFailedRequest } from "@/app/helpers/dashboard/isFailedRequest";
import { submitStore, type SubmitStoreInput, type SubmitStoreResult } from "@/app/helpers/dashboard/submitStore";
import { sellerHome } from "@/app/helpers/global/sellerHome";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { clearStoreDraft } from "@/app/lib/global/storeDraftStore";

/*
  Sends the store for review and keeps the answer: under way, failed, or sent
  too often. An address that was taken meanwhile goes back to the form, which
  owns that field.
*/
export function useCreateStoreSend({
  mode,
  scenario,
  limitReached: initialLimitReached,
  retryAt: initialRetryAt,
  onSlugTaken,
}: {
  mode: CreateStoreMode;
  scenario: string;
  limitReached: boolean;
  retryAt: string;
  onSlugTaken: () => void;
}) {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslation("createStore.actions");
  const [failure, setFailure] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [limitReached, setLimitReached] = useState(initialLimitReached);
  const [retryAt, setRetryAt] = useState(initialRetryAt);

  async function send(store: Omit<SubmitStoreInput, "resending" | "scenario">) {
    setFailure(null);
    setPending(true);
    // A request without a usable answer keeps this failed one.
    let result: SubmitStoreResult = { ok: false, code: "COULD_NOT_SEND" };
    try {
      result = await submitStore({ ...store, resending: mode === "rejected", scenario });
    } catch (error) {
      if (!isFailedRequest(error)) {
        setPending(false);
        throw error;
      }
    }
    if (result.ok) {
      // Still pending until the next page opens, so the store can't be sent twice.
      clearStoreDraft();
      router.replace(sellerHome(locale, result.data));
      return;
    }
    setPending(false);
    switch (result.code) {
      case "SLUG_TAKEN":
        onSlugTaken();
        return;
      case "TOO_MANY_TRIES":
        setRetryAt(result.retry_at);
        setLimitReached(true);
        return;
      case "COULD_NOT_SEND":
        setFailure(t.failed);
    }
  }

  return { failure, pending, limitReached, retryAt, send };
}
