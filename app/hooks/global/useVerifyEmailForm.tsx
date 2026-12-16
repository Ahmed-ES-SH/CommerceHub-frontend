"use client";

import { useRef, useState, type FormEvent } from "react";
import { mockVerifyEmailCode } from "@/app/helpers/global/mockVerifyEmailCode";
import { CODE_LENGTH, useCodeInput } from "@/app/hooks/global/useCodeInput";
import { useCooldown } from "@/app/hooks/global/useCooldown";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";

/** Why the boxes are marked invalid: no six digits yet, or the answer from the check. */
export type VerifyCodeError = "MISSING" | "WRONG_CODE" | "CODE_EXPIRED";

/** How long Resend waits before it may send again. */
const RESEND_COOLDOWN_S = 30;

/*
  The state of the verify-email card: the six boxes, the check of the code,
  the resend wait, and the focus that follows each answer. A resend clears the
  sample's scenario, because a fresh code always works.
*/
export function useVerifyEmailForm() {
  const codeInput = useCodeInput();
  const scenario = useMockScenario();
  const cooldown = useCooldown(RESEND_COOLDOWN_S);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<"WRONG_CODE" | "CODE_EXPIRED" | undefined>();
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [resent, setResent] = useState(false);
  const [scenarioCleared, setScenarioCleared] = useState(false);
  const resendRef = useRef<HTMLButtonElement>(null);

  const complete = codeInput.code.length === CODE_LENGTH;
  const error: VerifyCodeError | undefined =
    serverError ?? (submitted && !complete ? "MISSING" : undefined);

  function digitChanged() {
    setServerError(undefined);
    setResent(false);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (verifying) return;
    setSubmitted(true);
    setServerError(undefined);
    if (!complete) return codeInput.focusFirstEmpty();

    setVerifying(true);
    const result = await mockVerifyEmailCode({
      code: codeInput.code,
      scenario: scenarioCleared ? "normal" : scenario,
    });
    setVerifying(false);
    if (result.ok) {
      setVerified(true);
      return;
    }
    setServerError(result.code);
    if (result.code === "CODE_EXPIRED") resendRef.current?.focus();
    else codeInput.refs[0].current?.focus();
  }

  function resend() {
    codeInput.reset();
    setSubmitted(false);
    setServerError(undefined);
    setResent(true);
    setScenarioCleared(true);
    cooldown.start();
  }

  return {
    codeInput,
    error,
    verifying,
    verified,
    resent,
    secondsLeft: cooldown.secondsLeft,
    resendRef,
    digitChanged,
    submit,
    resend,
  };
}
