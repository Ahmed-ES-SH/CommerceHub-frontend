"use client";

import { useEffect, useState } from "react";
import { checkStoreSlug, type SlugAvailability } from "@/app/helpers/dashboard/checkStoreSlug";

export type SlugStatus = SlugAvailability | "idle" | "checking";

const SLUG_CHECK_DELAY_MS = 400;

export function useCreateStoreAddressCheck({
  mode,
  scenario,
  slug,
}: {
  mode: "create" | "rejected";
  scenario: string;
  slug: string;
}) {
  const [slugStatus, setSlugStatus] = useState<SlugStatus>(() => initialStatus(mode, slug));
  const [slugSuggestion, setSlugSuggestion] = useState<string | null>(null);

  useEffect(() => {
    if (mode === "rejected") return;
    const trimmed = slug.trim();
    if (!trimmed) return;
    let cancelled = false;
    const timer = setTimeout(() => {
      void checkStoreSlug(trimmed, scenario).then((result) => {
        if (cancelled) return;
        setSlugStatus(result.status);
        setSlugSuggestion(result.suggestion);
      });
    }, SLUG_CHECK_DELAY_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [mode, scenario, slug]);

  function markChecking(value: string) {
    setSlugStatus(value.trim() ? "checking" : "idle");
    setSlugSuggestion(null);
  }

  function markTaken(suggestion: string) {
    setSlugStatus("taken");
    setSlugSuggestion(suggestion);
  }

  return { slugStatus, slugSuggestion, markChecking, markTaken };
}

function initialStatus(mode: "create" | "rejected", slug: string): SlugStatus {
  if (mode === "rejected" || !slug) return "idle";
  return "checking";
}
