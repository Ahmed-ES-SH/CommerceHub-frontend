import type { SaveBarState } from "@/app/components/global/form/SaveBar";

/** Where a form stands against what is saved; "saved" needs a save during this visit. */
export function saveBarState(dirty: boolean, savedOnce: boolean): SaveBarState {
  if (dirty) return "unsaved";
  return savedOnce ? "saved" : "unchanged";
}
