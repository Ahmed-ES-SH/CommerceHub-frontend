"use client";

import { useRef, useState, type FormEvent } from "react";
import { confirmEmailCode } from "@/app/helpers/global/confirmEmailCode";
import { sendEmailCode } from "@/app/helpers/global/sendEmailCode";
import type { BffFailure } from "@/app/helpers/global/sendToBff";
import { CODE_LENGTH, useCodeInput } from "@/app/hooks/global/useCodeInput";
import { useCooldown } from "@/app/hooks/global/useCooldown";
import { useLocale } from "@/app/hooks/global/useLocale";

/** Why the boxes are marked invalid: no six digits yet, or the answer from the check. */
export type VerifyCodeError = "MISSING" | "WRONG_CODE" | "CODE_EXPIRED";

/** What became of the last press on Resend. */
export type ResendStatus = "idle" | "sending" | "sent" | "limited";

/** How long the API waits before it sends the next code. */
const RESEND_COOLDOWN_S = 30;

/*
  The state of the verify-email card: the six boxes, the check of the code,
  the resend wait, and the focus that follows each answer. A right code shows
  in the session (showPersonFrom), and the card reads it from there.
*/
export function useVerifyEmailForm() {
  const locale = useLocale();
  const codeInput = useCodeInput();
  const cooldown = useCooldown();
  const [submitted, setSubmitted] = useState(false);
  const [codeRefusal, setCodeRefusal] = useState<"WRONG_CODE" | "CODE_EXPIRED" | null>(null);
  const [failure, setFailure] = useState<BffFailure | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [resendStatus, setResendStatus] = useState<ResendStatus>("idle");
  const resendRef = useRef<HTMLButtonElement>(null);

  const complete = codeInput.code.length === CODE_LENGTH;
  const error: VerifyCodeError | null = codeRefusal ?? (submitted && !complete ? "MISSING" : null);

  function clearAnswers() {
    setCodeRefusal(null);
    setFailure(null);
    // A code that is on its way stays so until its answer is here: no second send.
    setResendStatus((status) => (status === "sending" ? status : "idle"));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (verifying) return;
    setSubmitted(true);
    clearAnswers();
    if (!complete) return codeInput.focusFirstEmpty();

    setVerifying(true);
    const answer = await confirmEmailCode(codeInput.code, locale);
    setVerifying(false);
    if (answer.ok) return;
    if (answer.code === "FAILED") return setFailure(answer.failure);
    setCodeRefusal(answer.code);
    if (answer.code === "CODE_EXPIRED") resendRef.current?.focus();
    else codeInput.refs[0].current?.focus();
  }

  async function resend() {
    if (resendStatus === "sending") return;
    clearAnswers();
    setResendStatus("sending");
    const answer = await sendEmailCode(locale);
    if (answer.ok) {
      setResendStatus("sent");
      setSubmitted(false);
      cooldown.start(RESEND_COOLDOWN_S);
      return codeInput.reset();
    }
    if (answer.failure.kind === "tooMany") {
      setResendStatus("limited");
      cooldown.start(answer.failure.seconds);
      // The waiting button can't hold the focus, and the last code may still work.
      return codeInput.focusFirstEmpty();
    }
    setResendStatus("idle");
    setFailure(answer.failure);
  }

  return {
    codeInput,
    error,
    failure,
    verifying,
    resendStatus,
    secondsLeft: cooldown.secondsLeft,
    resendRef,
    digitChanged: clearAnswers,
    submit,
    resend,
  };
}
