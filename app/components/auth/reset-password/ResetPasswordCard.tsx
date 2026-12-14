"use client";

import Link from "next/link";
import ResetPasswordChecking from "@/app/components/auth/reset-password/ResetPasswordChecking";
import ResetPasswordDone from "@/app/components/auth/reset-password/ResetPasswordDone";
import ResetPasswordExpired from "@/app/components/auth/reset-password/ResetPasswordExpired";
import ResetPasswordForm from "@/app/components/auth/reset-password/ResetPasswordForm";
import AuthCard from "@/app/components/auth/shared/AuthCard";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { ResetPasswordFormState } from "@/app/hooks/global/useResetPasswordForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

type ResetPasswordCardProps = {
  form: ResetPasswordFormState;
  /** The id of the page heading, which labels the form. */
  labelledBy: string;
};

/*
  The card with the kerb under it. It holds one state at a time: the check,
  the form, the password that was changed, or the link that no longer works.
  The link to sign in sits under the form, where the card has room for it.
*/
export default function ResetPasswordCard({ form, labelledBy }: ResetPasswordCardProps) {
  const locale = useLocale();
  const t = useTranslation("resetPassword");
  const back = useTranslation("auth.forgotPassword");
  const { state, titleRef } = form;

  return (
    <AuthCard>
      {state === "checking" && <ResetPasswordChecking label={t.checking} />}
      {state === "expired" && <ResetPasswordExpired titleRef={titleRef} />}
      {state === "done" && <ResetPasswordDone titleRef={titleRef} />}
      {state === "form" && (
        <>
          <ResetPasswordForm form={form} labelledBy={labelledBy} />
          <p className="m-0 mt-6 border-t border-kerb-line pt-5 text-[0.95rem]">
            {back.backPrompt}{" "}
            <Link
              href={routes.login(locale)}
              className="font-bold text-awning-cobalt underline underline-offset-4"
            >
              {back.backLink}
            </Link>
          </p>
        </>
      )}
    </AuthCard>
  );
}
