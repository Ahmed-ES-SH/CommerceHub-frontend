"use client";

import { X } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The strip after a removal: it stays until the seller undoes or closes it,
  removes another section, discards or publishes. There is no timer, and
  Undo is not possible once the page is full again.
*/
export default function LandingPageUndoStrip({
  name,
  onUndo,
  onDismiss,
}: {
  name: string;
  onUndo: () => void;
  onDismiss: () => void;
}) {
  const t = useTranslation("landingPage.sections");

  return (
    <div className="flex items-center gap-2 rounded-xl bg-pavement-deep p-2 ps-3">
      <span className="min-w-0 flex-1 text-sm font-semibold text-night-ink">
        {formatMessage(t.removedOne, { name })}
      </span>
      <PillButton variant="line" onClick={onUndo} className="min-h-11 shrink-0">
        {t.undo}
      </PillButton>
      <button
        type="button"
        aria-label={t.dismissRemoved}
        onClick={onDismiss}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-night-ink hover:bg-pavement"
      >
        <X className="size-4" aria-hidden="true" focusable="false" />
      </button>
    </div>
  );
}
