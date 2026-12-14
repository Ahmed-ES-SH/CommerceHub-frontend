"use client";

import { User } from "lucide-react";
import PasswordRuleHint from "@/app/components/auth/reset-password/PasswordRuleHint";
import AuthError from "@/app/components/auth/shared/AuthError";
import AuthCardTitle from "@/app/components/auth/shared/AuthCardTitle";
import PasswordField from "@/app/components/global/form/PasswordField";
import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { ResetPasswordFormState } from "@/app/hooks/global/useResetPasswordForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type ResetPasswordFormProps = {
  form: ResetPasswordFormState;
  /** The id of the page heading, which labels the form. */
  labelledBy: string;
};

/*
  The card with the new password in it: the account the link belongs to, the
  field, the rule the password has to meet and the button. The API takes the
  password twice, so the hidden field carries the address a password manager
  needs to save it against.
*/
export default function ResetPasswordForm({ form, labelledBy }: ResetPasswordFormProps) {
  const locale = useLocale();
  const t = useTranslation("resetPassword");
  const { changePassword, email, password, passwordRef, problem, ruleMet, saveError, saving, submit } = form;

  let fieldError: string | undefined;
  if (problem?.kind === "empty") fieldError = t.emptyPassword;
  else if (problem?.kind === "tooShort") {
    fieldError = formatMessage(t.shortPassword, { count: formatNumber(problem.count, locale) });
  }

  let saveErrorText: string | undefined;
  if (saveError === "COULD_NOT_SAVE") saveErrorText = t.couldNotSave;
  else if (saveError === "TOO_MANY_TRIES") saveErrorText = t.tooManyTries;

  return (
    <div className="grid gap-7">
      <AuthCardTitle>{t.cardTitle}</AuthCardTitle>

      <div className="flex items-center gap-3 rounded-[10px] bg-pavement px-4 py-3.5">
        <User className="size-[22px] shrink-0 text-dusk-ink" aria-hidden="true" focusable="false" />
        <p className="m-0 text-[0.98rem] text-night-ink">
          {t.accountPrefix}{" "}
          <bdi dir="ltr" className="font-semibold [overflow-wrap:anywhere]">
            {email}
          </bdi>
        </p>
      </div>

      <form noValidate aria-labelledby={labelledBy} onSubmit={submit} className="grid gap-5">
        <input
          type="text"
          name="username"
          value={email}
          autoComplete="username"
          readOnly
          tabIndex={-1}
          aria-hidden="true"
          className="sr-only"
        />
        <PasswordField
          ref={passwordRef}
          id="reset-password-new"
          name="password"
          autoComplete="new-password"
          label={t.passwordLabel}
          value={password}
          onChange={(event) => changePassword(event.target.value)}
          error={fieldError}
        />
        <PasswordRuleHint met={ruleMet} />
        {/* The live region is there before the words arrive, so the reason is announced. */}
        <div role="alert">{saveErrorText && <AuthError>{saveErrorText}</AuthError>}</div>
        <PillButton type="submit" variant="accent" className="w-full" disabled={saving}>
          {saving ? t.saving : t.submit}
        </PillButton>
      </form>
    </div>
  );
}
