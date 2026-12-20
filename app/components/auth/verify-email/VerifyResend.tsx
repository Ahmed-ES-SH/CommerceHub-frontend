"use client";

import type { RefObject } from "react";
import PillButton from "@/app/components/global/PillButton";
import { resendWaitText } from "@/app/helpers/global/resendWaitText";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ResendStatus } from "@/app/hooks/global/useVerifyEmailForm";
import { cn } from "@/app/lib/global/utils";

type VerifyResendProps = {
  buttonRef: RefObject<HTMLButtonElement | null>;
  status: ResendStatus;
  /** Zero when a new code may be asked for. */
  secondsLeft: number;
  onResend: () => void;
};

/*
  "Resend code", which counts its own wait down, and the line under it that
  says what came of it. Only the line is announced, never each second.
*/
export default function VerifyResend({ buttonRef, status, secondsLeft, onResend }: VerifyResendProps) {
  const locale = useLocale();
  const t = useTranslation("auth.verifyEmail");
  const waiting = secondsLeft > 0;
  const sending = status === "sending";

  function label(): string {
    if (sending) return t.resending;
    return waiting ? resendWaitText(secondsLeft, t, locale) : t.resend;
  }

  function outcome(): string | null {
    if (status === "sent") return t.resent;
    return status === "limited" ? t.resendLimited : null;
  }
  const outcomeText = outcome();

  return (
    <div className="grid">
      {/* Not disabled while it sends, so the focus stays on it. */}
      <PillButton
        ref={buttonRef}
        variant="line"
        onClick={onResend}
        className={cn("h-12 w-full", waiting && "tnum")}
        disabled={waiting}
        aria-busy={sending || undefined}
      >
        {label()}
      </PillButton>
      <p role="status" aria-live="polite" className="m-0 text-[0.92rem] font-semibold text-awning-cobalt">
        {outcomeText && <span className="mt-2 block">{outcomeText}</span>}
      </p>
    </div>
  );
}
