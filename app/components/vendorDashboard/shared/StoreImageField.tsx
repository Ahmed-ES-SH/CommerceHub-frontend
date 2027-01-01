"use client";

import { ImagePlus, X } from "lucide-react";
import type { ReactNode, Ref } from "react";
import FieldError from "@/app/components/global/form/FieldError";
import PillButton from "@/app/components/global/PillButton";
import { pillButton, pillContentClass } from "@/app/lib/global/pillButton";
import { cn } from "@/app/lib/global/utils";

export type StoreImageFieldProps = {
  /** The id of the file input. */
  id: string;
  /** The frame that shows the image. */
  preview: ReactNode;
  /** The one name of the picker, such as "Add logo". */
  chooseLabel: string;
  removeLabel: string;
  /** Where the image shows and which files fit. */
  note: string;
  /** The kinds of file the picker offers. */
  accept: string;
  /** What saving will do to the image, while that isn't done yet. */
  change?: string | null;
  error?: string;
  /** The remove button shows only when there is an image to remove. */
  canRemove: boolean;
  inputRef?: Ref<HTMLInputElement>;
  onPick: (file: File | null) => void;
  onRemove: () => void;
  disabled?: boolean;
  /** Why the image can't be changed here. It turns both controls off and stands under them. */
  blockedReason?: string;
};

/*
  The image picker of the store's logo: the preview with the buttons and the
  help beside it, or under it where there is no room. The file input lies
  unseen over its pill, so the pill is pressed, focused and read as one
  control. The file rules live in the schema.
*/
export default function StoreImageField({
  id,
  preview,
  chooseLabel,
  removeLabel,
  note,
  accept,
  change,
  error,
  canRemove,
  inputRef,
  onPick,
  onRemove,
  disabled = false,
  blockedReason,
}: StoreImageFieldProps) {
  const noteId = `${id}-note`;
  const errorId = `${id}-error`;
  const blockedId = blockedReason ? `${id}-blocked` : undefined;
  const describedBy = [blockedId, error && errorId, noteId].filter(Boolean).join(" ");

  function remove() {
    onRemove();
    // The button is about to go away, so the focus moves to the picker.
    document.getElementById(id)?.focus();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        {preview}
        <div className="flex min-w-0 flex-1 basis-44 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <span className="relative inline-flex">
              <input
                id={id}
                ref={inputRef}
                type="file"
                accept={accept}
                // An empty title keeps the browser's own "No file chosen" away.
                title=""
                aria-label={chooseLabel}
                aria-describedby={describedBy}
                aria-invalid={error ? true : undefined}
                disabled={disabled || Boolean(blockedReason)}
                className="peer absolute inset-0 z-1 size-full cursor-pointer opacity-0 file:cursor-pointer disabled:cursor-not-allowed"
                onChange={(event) => {
                  onPick(event.target.files?.[0] ?? null);
                  // The same file can be picked again after it was removed.
                  event.target.value = "";
                }}
              />
              <span
                aria-hidden="true"
                className={cn(
                  pillButton({ variant: "line" }),
                  "min-h-11 gap-1.5 peer-hover:bg-night-ink peer-hover:text-canvas-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-awning-cobalt peer-disabled:opacity-50",
                )}
              >
                <span className={pillContentClass}>
                  <ImagePlus className="size-4" focusable="false" />
                  {chooseLabel}
                </span>
              </span>
            </span>
            {canRemove && (!disabled || blockedReason) && (
              <PillButton
                variant="quiet"
                onClick={remove}
                disabled={Boolean(blockedReason)}
                aria-describedby={blockedId}
                className="min-h-11"
              >
                <X className="size-4" aria-hidden="true" focusable="false" />
                {removeLabel}
              </PillButton>
            )}
          </div>
          <p id={noteId} className="m-0 text-[0.85rem] leading-snug text-dusk-ink">
            {note}
          </p>
          {blockedReason && (
            <p id={blockedId} className="m-0 text-[0.85rem] font-semibold leading-snug text-night-ink">
              {blockedReason}
            </p>
          )}
        </div>
      </div>
      {/* Always on the page, so a screen reader hears what a picked file changed. */}
      <div role="status">
        {error && (
          <FieldError id={errorId} className="mt-2">
            {error}
          </FieldError>
        )}
        {!error && change && <p className="m-0 mt-2 text-[0.85rem] font-semibold text-night-ink">{change}</p>}
      </div>
    </div>
  );
}
