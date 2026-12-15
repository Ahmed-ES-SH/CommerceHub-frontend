"use client";

import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { scrollToStreet } from "@/app/helpers/website/scrollToStreet";
import { useHomeSearch } from "@/app/hooks/website/useHomeSearch";

/*
  The hero search (DESIGN.md, Inputs): a white pill shell, the one thing
  that floats (awning lift, marigold ring on focus). Typing searches the
  street live; submitting also walks to the best window at once.
*/
export default function HomeSearchForm() {
  const t = useTranslation("home.hero");
  const { query, search, inputRef } = useHomeSearch();

  return (
    <form
      role="search"
      autoComplete="off"
      onSubmit={(event) => {
        event.preventDefault();
        search(query, { now: true });
        // On touch, put the keyboard away so it doesn't cover the street.
        if (window.matchMedia("(pointer: coarse)").matches) inputRef.current?.blur();
        scrollToStreet();
      }}
      className="flex items-center gap-1.5 rounded-full bg-canvas-white py-[5px] ps-[18px] pe-[5px] text-night-ink shadow-awning-lift focus-within:shadow-search-focus max-sm:flex-wrap max-sm:rounded-[22px] max-sm:p-1.5"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5 flex-none fill-none stroke-dusk-ink max-sm:ms-2.5"
        strokeWidth={2.2}
        strokeLinecap="round"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <label htmlFor="home-search" className="sr-only">
        {t.searchLabel}
      </label>
      <input
        ref={inputRef}
        id="home-search"
        type="search"
        enterKeyHint="search"
        value={query}
        onChange={(event) => search(event.target.value)}
        placeholder={t.placeholder}
        className="h-11 min-w-0 flex-1 border-0 bg-transparent px-1.5 text-[1.05rem] outline-0 placeholder:text-dusk-ink focus-visible:outline-0"
      />
      <PillButton type="submit" variant="accent" className="focus-visible:outline-awning-cobalt! max-sm:w-full">
        {t.submit}
      </PillButton>
    </form>
  );
}
