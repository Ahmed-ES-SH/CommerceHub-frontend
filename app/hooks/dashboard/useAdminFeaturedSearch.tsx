"use client";

import { useCallback, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import { withFeaturedStatus, withNextPage } from "@/app/helpers/dashboard/adminFeaturedView";
import { searchAdminProducts } from "@/app/helpers/dashboard/searchAdminProducts";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { AdminFeaturedSearchAnswer } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { VendorFeaturedStatus } from "@/app/lib/dashboard/vendorTypes";
import { SEARCH_MIN_LENGTH } from "@/app/lib/website/searchConstants";

/** How long the typing rests before the products are searched. */
const TYPING_PAUSE_MS = 300;

/** The matches of one word; `found` is null when there was no usable answer. */
type Answer = { word: string; found: AdminFeaturedSearchAnswer | null };

type SearchStatus = "empty" | "tooShort" | "searching" | "failed" | "found";

function searchStatus(word: string, answer: Answer | null): SearchStatus {
  if (word.length < SEARCH_MIN_LENGTH) return word ? "tooShort" : "empty";
  if (answer?.word !== word) return "searching";
  return answer.found ? "found" : "failed";
}

/*
  The search of "Feature a product". The word lives here and not in the page's
  address, so typing reads nothing but the matches. The matches of the last word
  stay while the next one is searched, and `status` says which they are.
*/
export function useAdminFeaturedSearch() {
  const locale = useLocale();
  const [isOpen, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [more, setMore] = useState<"idle" | "loading" | "failed">("idle");
  /** The word of the latest search. An answer for an earlier one is ignored. */
  const sentWord = useRef("");
  /** The word in the field, for a "Show more" that answers after it changed. */
  const typedWord = useRef("");
  const word = text.trim();
  const status = searchStatus(word, answer);
  const found = word.length < SEARCH_MIN_LENGTH ? null : (answer?.found ?? null);

  async function read(next: string) {
    sentWord.current = next;
    setMore("idle");
    const matches = await searchAdminProducts(next, 1, locale);
    if (sentWord.current === next) setAnswer({ word: next, found: matches });
  }

  const readTyped = useEffectEvent(() => {
    // Never twice in a row for the same word.
    if (word !== sentWord.current) void read(word);
  });

  useEffect(() => {
    if (word.length < SEARCH_MIN_LENGTH) return;
    const timer = setTimeout(readTyped, TYPING_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [word]);

  /** Drops the word, the matches and any search that is running. */
  const close = useCallback(() => {
    sentWord.current = "";
    typedWord.current = "";
    setOpen(false);
    setText("");
    setAnswer(null);
    setMore("idle");
  }, []);

  // Next.js keeps a page that was left, and the dialog must not come back with it.
  useLayoutEffect(() => close, [close]);

  function type(next: string) {
    typedWord.current = next.trim();
    setText(next);
    if (next.trim() !== word) setMore("idle");
  }

  function retry() {
    setAnswer(null);
    void read(word);
  }

  /** Adds the next page. Answers with the first row it added, or else the last one, for the focus. */
  async function showMore(): Promise<string | null> {
    if (!answer?.found || more === "loading") return null;
    const { word: asked, found: shown } = answer;
    setMore("loading");
    const next = await searchAdminProducts(asked, shown.meta.current_page + 1, locale);
    // The word changed or the dialog closed meanwhile.
    if (typedWord.current !== asked) return null;
    setMore(next ? "idle" : "failed");
    if (!next) return null;
    setAnswer((current) =>
      current?.found && current.word === asked
        ? { word: asked, found: withNextPage(current.found, next) }
        : current,
    );
    const rows = withNextPage(shown, next).data;
    return (rows[shown.data.length] ?? rows.at(-1))?.id ?? null;
  }

  function markDecided(productId: string, featuredStatus: VendorFeaturedStatus) {
    setAnswer((current) =>
      current?.found
        ? { ...current, found: withFeaturedStatus(current.found, productId, featuredStatus) }
        : current,
    );
  }

  return {
    isOpen,
    text,
    word,
    status,
    /** The rows to show: of `word` when `status` is "found", else of the word before it. */
    found,
    more,
    hasMore: status === "found" && found !== null && found.meta.current_page < found.meta.last_page,
    open: () => setOpen(true),
    close,
    type,
    retry,
    showMore,
    markDecided,
  };
}

export type AdminFeaturedSearch = ReturnType<typeof useAdminFeaturedSearch>;
