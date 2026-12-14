"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

/*
  The side panel of Adjust stock (build notes 5, design): a native <dialog>
  that sits at the end edge, so it slides in from the right in English and
  from the left in Arabic, and fills the screen on a phone. showModal() traps
  the focus and dims the page; the focus goes back to the button that opened
  it. Escape, the backdrop and the close button ask to close; they do nothing
  while a save is running.
*/
export default function VendorStockPanel({
  open,
  wide,
  busy,
  title,
  closeLabel,
  onRequestClose,
  header,
  children,
}: {
  open: boolean;
  /** A product with options needs the 640px panel. */
  wide: boolean;
  busy: boolean;
  title: string;
  closeLabel: string;
  onRequestClose: () => void;
  /** The product under the title: photo, name and what identifies the option. */
  header: ReactNode;
  children: ReactNode;
}) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      openerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
      if (document.activeElement === document.body) openerRef.current?.focus();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby={titleId}
      aria-busy={busy || undefined}
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onRequestClose();
      }}
      onClick={(event) => {
        if (!busy && event.target === dialogRef.current) onRequestClose();
      }}
      className={cn(
        "m-0 ms-auto h-dvh max-h-none w-full max-w-none overflow-hidden border-s border-kerb-line bg-canvas-white p-0 text-night-ink backdrop:bg-night-ink/45 open:flex open:flex-col",
        wide ? "sm:max-w-[640px]" : "sm:max-w-[560px]",
      )}
    >
      <div className="flex shrink-0 flex-col gap-5 bg-night-ink p-6 text-canvas-white">
        <div className="flex items-center justify-between gap-4">
          <h2 id={titleId} className="text-headline text-canvas-white">
            {title}
          </h2>
          <button
            type="button"
            aria-label={closeLabel}
            disabled={busy}
            onClick={onRequestClose}
            className="focus-on-dark inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink-raised text-canvas-white transition-colors duration-150 hover:bg-ink-line disabled:pointer-events-none disabled:opacity-50"
          >
            <X className="size-5" aria-hidden="true" focusable="false" />
          </button>
        </div>
        {header}
      </div>
      {children}
    </dialog>
  );
}
