"use client";

import {
  createRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
  type RefObject,
} from "react";

export const CODE_LENGTH = 6;

export type CodeInput = {
  digits: string[];
  /** The boxes joined; six characters once the code is complete. */
  code: string;
  refs: RefObject<HTMLInputElement | null>[];
  changeDigit: (index: number, value: string) => void;
  handleKeyDown: (index: number, event: KeyboardEvent<HTMLInputElement>) => void;
  handlePaste: (index: number, event: ClipboardEvent<HTMLInputElement>) => void;
  /** Clears every box and focuses the first. */
  reset: () => void;
  focusFirstEmpty: () => void;
};

const EMPTY = Array.from({ length: CODE_LENGTH }, () => "");

const onlyDigits = (text: string) => text.replace(/\D/g, "");

/** The first empty box at or after `start`, or the last box when none is. */
function firstEmptyFrom(digits: string[], start: number) {
  const empty = digits.findIndex((digit, at) => at >= start && digit === "");
  return empty === -1 ? CODE_LENGTH - 1 : empty;
}

/*
  Six single-digit boxes read as one code. Typing a digit advances to the next
  box, Backspace on an empty box steps back, and a paste or a one-time-code
  autofill (the whole code lands in one box) fills the boxes from that box.
  The caller owns the row's direction and labels.
*/
export function useCodeInput(): CodeInput {
  // The boxes' refs never change, so they live in state rather than a ref:
  // rendering reads the array, never a ref's current value.
  const [refs] = useState<RefObject<HTMLInputElement | null>[]>(() =>
    Array.from({ length: CODE_LENGTH }, () => createRef<HTMLInputElement>()),
  );
  const [digits, setDigits] = useState<string[]>(EMPTY);

  function focus(index: number) {
    refs[index].current?.focus();
  }

  function fillFrom(index: number, run: string) {
    const next = digits.map((existing, at) =>
      at >= index && at < index + run.length ? run[at - index] : existing,
    );
    setDigits(next);
    focus(firstEmptyFrom(next, index + run.length));
  }

  function changeDigit(index: number, value: string) {
    const typed = onlyDigits(value);
    if (typed.length >= CODE_LENGTH) return fillFrom(index, typed.slice(0, CODE_LENGTH - index));
    // Typing into a filled box appends; the newest key is the one to keep.
    const digit = typed.slice(-1);
    setDigits((current) => current.map((existing, at) => (at === index ? digit : existing)));
    if (digit && index < CODE_LENGTH - 1) focus(index + 1);
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !event.currentTarget.value && index > 0) {
      focus(index - 1);
    }
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    const pasted = onlyDigits(event.clipboardData.getData("text")).slice(0, CODE_LENGTH - index);
    if (!pasted) return;
    event.preventDefault();
    fillFrom(index, pasted);
  }

  function reset() {
    setDigits(EMPTY);
    focus(0);
  }

  return {
    digits,
    code: digits.join(""),
    refs,
    changeDigit,
    handleKeyDown,
    handlePaste,
    reset,
    focusFirstEmpty: () => focus(firstEmptyFrom(digits, 0)),
  };
}
