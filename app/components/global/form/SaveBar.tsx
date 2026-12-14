import type { ReactNode } from "react";
import PillButton from "@/app/components/global/PillButton";

/** Sits inside its form: the save button submits it, so Enter saves too. */
type SaveBarProps = {
  status: ReactNode;
  saveLabel: string;
  discardLabel: string;
  onDiscard: () => void;
  busy?: boolean;
  busyLabel?: string;
  saveDisabled?: boolean;
};

export default function SaveBar({
  status,
  saveLabel,
  discardLabel,
  onDiscard,
  busy = false,
  busyLabel,
  saveDisabled = false,
}: SaveBarProps) {
  return (
    <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 border-t border-dusk-ink bg-canvas-white p-3 sm:px-5">
      <p className="m-0 min-h-11 flex-1 content-center text-sm" role="status" aria-live="polite">
        {status}
      </p>
      <div className="flex w-full gap-3 sm:w-auto">
        <PillButton
          type="button"
          onClick={onDiscard}
          disabled={busy}
          variant="line"
          className="min-h-11 flex-1 sm:flex-none"
        >
          {discardLabel}
        </PillButton>
        <PillButton
          type="submit"
          disabled={busy || saveDisabled}
          aria-busy={busy || undefined}
          variant="accent"
          className="min-h-11 flex-1 sm:flex-none"
        >
          {busy ? busyLabel ?? saveLabel : saveLabel}
        </PillButton>
      </div>
    </div>
  );
}
