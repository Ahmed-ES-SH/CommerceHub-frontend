"use client";

import { ImagePlus, X } from "lucide-react";
import type { ReactNode, Ref } from "react";
import FieldError from "@/app/components/global/form/FieldError";
import { cn } from "@/app/lib/global/utils";

type StoreLogoFieldProps = {
  /** The id of the file input; the visible button is its label. */
  id: string;
  /** The square that shows the logo, or the initials when there is none. */
  preview: ReactNode;
  /** "inline" puts the buttons beside the square, "stacked" puts them below it. */
  layout: "inline" | "stacked";
  chooseLabel: string;
  removeLabel: string;
  note: string;
  error?: string;
  /** The remove button shows only when there is a logo to remove. */
  canRemove: boolean;
  inputRef?: Ref<HTMLInputElement>;
  onPick: (file: File | null) => void;
  onRemove: () => void;
  disabled?: boolean;
};

const BUTTON_CLASS =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-night-ink px-4 text-[0.9rem] font-bold text-night-ink transition-colors duration-150 hover:bg-night-ink hover:text-canvas-white";

/*
  The logo picker both store pages use (build notes 08): an image of at most
  2 MB, picked from the device. The page decides what the square shows and
  which words the buttons carry; the file rules live in the schema.
*/
export default function StoreLogoField({
  id,
  preview,
  layout,
  chooseLabel,
  removeLabel,
  note,
  error,
  canRemove,
  inputRef,
  onPick,
  onRemove,
  disabled = false,
}: StoreLogoFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className={cn("flex gap-4", layout === "inline" ? "flex-wrap items-center" : "flex-col")}>
        {preview}
        <div className={cn("flex gap-2", layout === "inline" ? "flex-col items-start" : "flex-wrap")}>
          <input
            id={id}
            ref={inputRef}
            type="file"
            accept="image/*"
            disabled={disabled}
            className="peer sr-only"
            onChange={(event) => {
              onPick(event.target.files?.[0] ?? null);
              // The same file can be picked again after it was removed.
              event.target.value = "";
            }}
          />
          <label
            htmlFor={id}
            className={cn(
              BUTTON_CLASS,
              "peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-awning-cobalt",
              disabled && "pointer-events-none opacity-50",
            )}
          >
            <ImagePlus className="size-4" aria-hidden="true" focusable="false" />
            {chooseLabel}
          </label>
          {canRemove && !disabled && (
            <button type="button" onClick={onRemove} className={BUTTON_CLASS}>
              <X className="size-4" aria-hidden="true" focusable="false" />
              {removeLabel}
            </button>
          )}
        </div>
      </div>
      <p className="m-0 text-[0.85rem] text-dusk-ink">{note}</p>
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}
