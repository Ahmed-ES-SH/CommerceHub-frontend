"use client";

import { useState, type ChangeEvent, type FocusEvent, type KeyboardEvent } from "react";
import { matchingText } from "@/app/helpers/dashboard/adminIndex";

/** A store, or every store when the slug is null. */
type StoreChoice = { slug: string | null; name: string };

function scrollToOption(option: HTMLLIElement | null) {
  option?.scrollIntoView({ block: "nearest" });
}

/*
  The state of the searchable Store filter. Until something is typed, the
  field shows the chosen store and the list shows every choice. Leaving the
  field without choosing changes nothing.
*/
export function useAdminOrdersStoreFilter({
  choices,
  chosenSlug,
  onChoose,
}: {
  choices: StoreChoice[];
  chosenSlug: string | null;
  onChoose: (slug: string | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const chosenIndex = choices.findIndex((choice) => choice.slug === chosenSlug);
  const matches = choices.filter((choice) => matchingText(choice.name, typed ?? ""));

  function openList() {
    if (open) return;
    setOpen(true);
    setActiveIndex(chosenIndex);
  }

  function close() {
    setOpen(false);
    setTyped(null);
    setActiveIndex(-1);
  }

  function choose(choice: StoreChoice) {
    close();
    if (choice.slug !== chosenSlug) onChoose(choice.slug);
  }

  function move(step: 1 | -1) {
    if (!open) return openList();
    if (matches.length === 0) return;
    // With no active row, down starts at the first one and up at the last.
    const start = activeIndex < 0 && step < 0 ? 0 : activeIndex;
    setActiveIndex((start + step + matches.length) % matches.length);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      move(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter" && open && matches[activeIndex]) {
      event.preventDefault();
      choose(matches[activeIndex]);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      close();
    }
  }

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    const text = event.target.value;
    setTyped(text);
    setOpen(true);
    // Enter takes the first match of a typed word, but an emptied field chooses nothing.
    setActiveIndex(text.trim() ? 0 : -1);
  }

  return {
    open,
    matches,
    activeIndex,
    activeRef: scrollToOption,
    fieldText: typed ?? choices[chosenIndex]?.name ?? "",
    choose,
    fieldEvents: {
      onChange,
      onKeyDown,
      onClick: openList,
      onBlur: close,
      // The name is selected, so typing replaces it.
      onFocus: (event: FocusEvent<HTMLInputElement>) => event.target.select(),
    },
  };
}
