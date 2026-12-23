"use client";

import { useEffect, useRef, useState } from "react";
import { askStoreSlug } from "@/app/helpers/dashboard/storeRequests";
import { isCheckableSlug } from "@/app/helpers/dashboard/storeSlug";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { ApiSlugCheck } from "@/app/lib/dashboard/vendorStoreSchemas";

/** "idle" says nothing about the address: not asked, badly written, or nobody could say. */
export type SlugStatus = "idle" | "checking" | "free" | "taken";

const SLUG_CHECK_DELAY_MS = 400;

type SlugAnswer = {
  slug: string;
  check: Pick<ApiSlugCheck, "available" | "suggestion"> | null;
};

function statusOf(address: string, answer: SlugAnswer | null): SlugStatus {
  if (!isCheckableSlug(address)) return "idle";
  // An answer about another address says nothing about this one.
  if (answer?.slug !== address) return "checking";
  if (!answer.check) return "idle";
  return answer.check.available ? "free" : "taken";
}

/*
  Is the web address free? Asked while the seller types, after a short pause.
  Only the newest answer is kept, and it counts only for the address it was
  asked about. It is a hint: sending the store decides.
*/
export function useCreateStoreAddressCheck(slug: string | null) {
  const locale = useLocale();
  const [answer, setAnswer] = useState<SlugAnswer | null>(null);
  const newestRequest = useRef(0);
  // Null is an address that can't change, so there is nothing to ask.
  const address = slug?.trim() ?? "";

  useEffect(() => {
    if (!isCheckableSlug(address)) return;
    const timer = setTimeout(async () => {
      const request = ++newestRequest.current;
      const check = await askStoreSlug(address, locale);
      if (request === newestRequest.current) setAnswer({ slug: address, check });
    }, SLUG_CHECK_DELAY_MS);
    return () => clearTimeout(timer);
  }, [address, locale]);

  /** Sending found the address taken, which is newer than any check under way. */
  function reportTaken(taken: string, suggestion: string | null) {
    newestRequest.current += 1;
    setAnswer({ slug: taken, check: { available: false, suggestion } });
  }

  const status = statusOf(address, answer);
  return {
    status,
    suggestion: status === "taken" ? (answer?.check?.suggestion ?? null) : null,
    reportTaken,
  };
}
