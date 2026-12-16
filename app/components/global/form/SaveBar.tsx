"use client";

import type { MouseEvent, ReactNode } from "react";
import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/*
  Where the form stands against what is saved. "unchanged" is a form nobody
  touched yet; "saved" only follows a save, so it never claims one too early.
*/
export type SaveBarState = "unchanged" | "unsaved" | "saved";

/*
  `state` shows the shared words. `status` is for what those can't say, such
  as a failed save, and it wins while there is one.
*/
type SaveBarStatus =
  | { state: SaveBarState; status?: ReactNode }
  | { state?: undefined; status: ReactNode };

/** Sits inside its form: the save button submits it, so Enter saves too. */
type SaveBarProps = SaveBarStatus & {
  saveLabel: string;
  discardLabel: string;
  onDiscard: () => void;
  busy?: boolean;
  busyLabel?: string;
  saveDisabled?: boolean;
};

/*
  One row at every width. Phones have little room, so there the bar runs to
  the screen's edges over the frame's 24px gutter, and a long "Discard" breaks
  into two lines. A sentence keeps to two lines beside the buttons and is cut
  after that, on screen only; anything else, such as an error with its icon,
  gets its own row so it can be read whole.

  A button that can't be used is aria-disabled and not disabled, so it keeps
  the focus while the form saves and after it. With `state`, Discard works only
  while there is something to discard.
*/
export default function SaveBar({
  state,
  status,
  saveLabel,
  discardLabel,
  onDiscard,
  busy = false,
  busyLabel,
  saveDisabled = false,
}: SaveBarProps) {
  const t = useTranslation("common.saveBar");
  const message = status || (state && t[state]);
  const saveBlocked = busy || saveDisabled;
  const discardBlocked = busy || (state !== undefined && state !== "unsaved");

  // Enter in a field also clicks the save button, so this stops both ways to submit.
  function guardSave(event: MouseEvent<HTMLButtonElement>) {
    if (saveBlocked) event.preventDefault();
  }

  function discard() {
    if (!discardBlocked) onDiscard();
  }

  return (
    <div className="sticky bottom-0 z-10 flex min-h-16 flex-wrap items-center justify-end gap-x-2 border-t border-dusk-ink bg-canvas-white px-3 py-2 max-sm:-mx-6 sm:gap-x-3 sm:px-5">
      <div
        role="status"
        className={cn(
          "min-w-0 flex-1 text-sm leading-tight",
          typeof message !== "string" && "max-sm:basis-full max-sm:py-1",
        )}
      >
        {typeof message === "string" ? <p className="line-clamp-2">{message}</p> : message}
      </div>
      <PillButton
        type="button"
        onClick={discard}
        aria-disabled={discardBlocked}
        variant="quiet"
        className="h-11 max-sm:max-w-24 max-sm:leading-tight max-sm:whitespace-normal"
      >
        {discardLabel}
      </PillButton>
      <PillButton
        type="submit"
        onClick={guardSave}
        aria-disabled={saveBlocked}
        aria-busy={busy || undefined}
        variant="accent"
        className="max-sm:h-11 max-sm:px-4"
      >
        {busy ? busyLabel ?? saveLabel : saveLabel}
      </PillButton>
    </div>
  );
}
