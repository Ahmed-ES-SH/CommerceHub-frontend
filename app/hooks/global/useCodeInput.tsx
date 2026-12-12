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
  setDigit: (index: number, value: string) => void;
  handleKeyDown: (index: number, event: KeyboardEvent<HTMLInputElement>) => void;
  handlePaste: (index: number, event: ClipboardEvent<HTMLInputElement>) => void;
  /** Clears every box and focuses the first. */
  reset: () => void;
  focus: (index: number) => void;
};

const EMPTY = Array.from({ length: CODE_LENGTH }, () => "");

/*
  Six single-digit boxes read as one code. Typing a digit advances to the next
  box, Backspace on an empty box steps back, and a paste fills the boxes from
  the one pasted into. The caller owns the row's direction and labels.
*/
export function useCodeInput(): CodeInput {
  // The boxes' refs never change, so they live in state rather than a ref:
  // rendering reads the array, never a ref's current value.
  const [refs] = useState<RefObject<HTMLInputElement | null>[]>(() =>
    Array.from({ length: CODE_LENGTH }, () => createRef<HTMLInputElement>()),
  );
  const [digits, setDigits] = useState<string[]>(EMPTY);

  function focus(index: number) {
    refs[index]?.current?.focus();
  }

  function setDigit(index: number, value: string) {
    // A box holds one digit, whatever the keyboard or autofill sends.
    const digit = value.replace(/\D/g, "").slice(-1);
    setDigits((current) => current.map((existing, at) => (at === index ? digit : existing)));
    if (digit && index < CODE_LENGTH - 1) focus(index + 1);
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !event.currentTarget.value && index > 0) {
      focus(index - 1);
    }
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, CODE_LENGTH - index);
    if (!pasted) return;
    event.preventDefault();
    const next = digits.map((existing, at) =>
      at >= index && at < index + pasted.length ? pasted[at - index] : existing,
    );
    setDigits(next);
    // Land on the next empty box after the pasted run, or the last box.
    const empty = next.findIndex((digit, at) => at >= index + pasted.length && digit === "");
    focus(empty === -1 ? CODE_LENGTH - 1 : empty);
  }

  function reset() {
    setDigits(EMPTY);
    focus(0);
  }

  return {
    digits,
    code: digits.join(""),
    refs,
    setDigit,
    handleKeyDown,
    handlePaste,
    reset,
    focus,
  };
}
