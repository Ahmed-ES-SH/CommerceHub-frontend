"use client";

import ResetPasswordCard from "@/app/components/auth/reset-password/ResetPasswordCard";
import ResetPasswordSteps from "@/app/components/auth/reset-password/ResetPasswordSteps";
import { useResetPasswordForm } from "@/app/hooks/global/useResetPasswordForm";
import type { Locale } from "@/app/lib/global/locales";

type ResetPasswordPanelProps = {
  locale: Locale;
  email: string;
  token: string;
  scenario: string;
};

/*
  The page body: the card at the start, the reset steps at the end (stacked
  under the card below 1080px), like Forgot password. The card and the steps
  share one state, so the step marks follow the card.
*/
export default function ResetPasswordPanel({ locale, email, token, scenario }: ResetPasswordPanelProps) {
  const form = useResetPasswordForm({ email, token, scenario });
  const { state } = form;

  return (
    <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,32rem)_minmax(0,30rem)] lg:justify-between">
      <ResetPasswordCard form={form} />
      <ResetPasswordSteps locale={locale} state={state} />
    </div>
  );
}
