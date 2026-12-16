"use client";

import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useState } from "react";

/** How long the typing rests before the list is searched. */
const TYPING_REST_MS = 250;

type SearchState = {
  /** What the field shows. */
  text: string;
  /** The address's word when this state was made. */
  address: string;
  /** The words on their way to the address, oldest first. */
  sent: string[];
};

/*
  The address has a new word. One that this field sent is only a late answer,
  so what was typed since then stays. Any other came from Back, Forward or a
  link, and the field shows it.
*/
function followAddress(state: SearchState, address: string): SearchState {
  const index = state.sent.lastIndexOf(address);
  if (index === -1) return { text: address, address, sent: [] };
  return { ...state, address, sent: state.sent.slice(index + 1) };
}

/** The address's other parts: the filters and the sort, without the page. */
function keptParams(params: URLSearchParams): [string, string][] {
  return [...params].filter(([name]) => name !== "q" && name !== "page");
}

/*
  The live search of a dashboard list: the word goes to ?q= once the typing
  rests, or at once on Enter. It replaces the address, so Back leaves the list
  instead of walking through every word.
*/
export function useListSearch(action: string, query: string) {
  const router = useRouter();
  const params = new URLSearchParams(query);
  const address = (params.get("q") ?? "").trim();
  const kept = keptParams(params);

  const [state, setState] = useState<SearchState>({ text: address, address, sent: [] });
  if (state.address !== address) setState(followAddress(state, address));

  const word = state.text.trim();
  const requested = state.sent.at(-1) ?? address;

  function submit(text: string) {
    const nextWord = text.trim();
    if (nextWord === requested) return;
    setState((current) => ({ ...current, text, sent: [...current.sent, nextWord] }));
    const next = new URLSearchParams(kept);
    if (nextWord) next.set("q", nextWord);
    router.replace(next.size > 0 ? `${action}?${next}` : action, { scroll: false });
  }

  const submitTyped = useEffectEvent(() => submit(state.text));

  useEffect(() => {
    if (word === requested) return;
    const timer = setTimeout(submitTyped, TYPING_REST_MS);
    return () => clearTimeout(timer);
  }, [word, requested]);

  return {
    text: state.text,
    type: (text: string) => setState((current) => ({ ...current, text })),
    submit,
    keptParams: kept,
  };
}
