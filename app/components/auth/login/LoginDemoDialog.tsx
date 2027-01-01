"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import LoginDemoAccount from "@/app/components/auth/login/LoginDemoAccount";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DemoAccount } from "@/app/lib/global/demoAccounts";

type LoginDemoDialogProps = {
  accounts: readonly DemoAccount[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUse: (account: DemoAccount) => void;
};

/*
  The demo accounts (PRD §6.13 US-DEMO-01 AC1, §5.5) in a native <dialog>:
  one shopper, one store owner, one platform admin. showModal() gives the
  focus trap, the inert page behind it, Escape and focus return to the
  opener for free. The backdrop is Night Ink at partial opacity; the panel
  scrolls inside itself on short screens.
*/
export default function LoginDemoDialog({ accounts, open, onOpenChange, onUse }: LoginDemoDialogProps) {
  const t = useTranslation("auth.demo");
  const titleId = useId();
  const ledeId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Close before filling: the browser puts focus back on the demo button,
  // then fill() moves it to "Sign in", so the dialog never takes it back.
  function choose(account: DemoAccount) {
    if (dialogRef.current?.open) dialogRef.current.close();
    onOpenChange(false);
    onUse(account);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={ledeId}
      onClose={() => onOpenChange(false)}
      onClick={(event) => {
        // The panel's own children stop at the wrapper; only the backdrop
        // area and the dialog's edges have the dialog itself as the target.
        if (event.target === dialogRef.current) onOpenChange(false);
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-kerb-line bg-canvas-white p-0 text-night-ink backdrop:bg-night-ink/60"
    >
      <div className="grid gap-5 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-tool-title">
              {t.title}
            </h2>
            <p id={ledeId} className="mt-2 max-w-[46ch] text-dusk-ink">
              {t.lede}
            </p>
          </div>
          <button
            type="button"
            aria-label={t.close}
            onClick={() => onOpenChange(false)}
            className="-me-2 -mt-2 inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-dusk-ink transition-colors duration-150 hover:bg-pavement hover:text-night-ink"
          >
            <X className="size-5" aria-hidden="true" focusable="false" />
          </button>
        </div>
        <ul className="m-0 list-none border-t-2 border-night-ink p-0">
          {accounts.map((account) => (
            <LoginDemoAccount key={account.role} account={account} onUse={choose} />
          ))}
        </ul>
      </div>
    </dialog>
  );
}
