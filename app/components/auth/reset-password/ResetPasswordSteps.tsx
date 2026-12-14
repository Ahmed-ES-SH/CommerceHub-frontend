"use client";

import AuthSteps from "@/app/components/auth/shared/AuthSteps";
import ResetPasswordTip from "@/app/components/auth/reset-password/ResetPasswordTip";
import type { ResetPasswordState } from "@/app/hooks/global/useResetPasswordForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

const STEP_KEYS = ["enter", "open", "set"] as const;

type StepState = "done" | "current" | undefined;

/* Which steps are behind the visitor, and which one they are on. */
function stepStates(state: ResetPasswordState): StepState[] {
  switch (state) {
    case "checking":
      return ["done", "current", undefined];
    case "done":
      return ["done", "done", "done"];
    case "expired":
      return ["current", undefined, undefined];
    case "form":
      return ["done", "done", "current"];
  }
}

/*
  The side column: how the reset works, in three steps, then the tip. The
  steps are the ones from Forgot password, marked with how far the visitor
  has come.
*/
export default function ResetPasswordSteps({
  locale,
  state,
}: {
  locale: Locale;
  state: ResetPasswordState;
}) {
  const t = useTranslation("auth.forgotPassword");
  const labels = useTranslation("auth.steps");
  const states = stepStates(state);
  const steps = STEP_KEYS.map((key, index) => ({ key, ...t.steps[key], state: states[index] }));

  return (
    <AuthSteps
      locale={locale}
      id="reset-password-steps-title"
      title={t.stepsTitle}
      steps={steps}
      doneLabel={labels.done}
    >
      <ResetPasswordTip />
    </AuthSteps>
  );
}
