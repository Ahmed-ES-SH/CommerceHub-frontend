"use client";

import Link from "next/link";
import ForgotPasswordSent from "@/app/components/auth/forgot-password/ForgotPasswordSent";
import AuthCard from "@/app/components/auth/shared/AuthCard";
import AuthCardTitle from "@/app/components/auth/shared/AuthCardTitle";
import AuthError from "@/app/components/auth/shared/AuthError";
import AuthField from "@/app/components/auth/shared/AuthField";
import PillButton from "@/app/components/global/PillButton";
import { authFailureText } from "@/app/helpers/global/authFailureText";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useForgotPasswordForm } from "@/app/hooks/global/useForgotPasswordForm";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

const TITLE_ID = "forgot-password-title";

/*
  The reset card. Once the API has taken the request, the form gives way to
  the sent view, which takes focus; "Try another email" brings it back.
*/
export default function ForgotPasswordForm() {
  const locale = useLocale();
  const t = useTranslation("auth.forgotPassword");
  const fields = useTranslation("auth.fields");
  const failures = useTranslation("auth.failures");
  const { email, error, failure, sending, sentEmail, emailRef, changeEmail, submit, tryAnother } =
    useForgotPasswordForm();

  const emailError =
    error && formatMessage(fields.errors[error], { example: isolate("name@example.com") });

  return (
    <AuthCard>
      {sentEmail !== null ? (
        <ForgotPasswordSent email={sentEmail} onTryAnother={tryAnother} />
      ) : (
        <div className="grid gap-7">
          <div className="grid gap-2">
            <AuthCardTitle id={TITLE_ID}>{t.title}</AuthCardTitle>
            <p className="m-0 max-w-[46ch] text-dusk-ink">{t.lede}</p>
          </div>

          <form method="post" noValidate aria-labelledby={TITLE_ID} onSubmit={submit} className="grid gap-5">
            <AuthField
              ref={emailRef}
              id="forgot-password-email"
              name="email"
              type="email"
              dir="ltr"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={t.emailPlaceholder}
              label={t.emailLabel}
              value={email}
              onChange={(event) => changeEmail(event.target.value)}
              error={emailError}
            />
            {/* Always in the form: Enter submits without moving the focus, so the
                field's own error would go unannounced. */}
            <div role="alert" className="sr-only">
              {emailError}
            </div>
            <div role="alert" className={failure ? undefined : "sr-only"}>
              {failure && <AuthError>{authFailureText(failure, failures, locale)}</AuthError>}
            </div>
            <PillButton type="submit" variant="accent" className="w-full" disabled={sending}>
              {sending ? t.submitting : t.submit}
            </PillButton>
          </form>
        </div>
      )}

      <p className="m-0 mt-6 border-t border-kerb-line pt-5 text-[0.95rem]">
        {t.backPrompt}{" "}
        <Link href={routes.login(locale)} className="font-bold text-awning-cobalt underline underline-offset-4">
          {t.backLink}
        </Link>
      </p>
    </AuthCard>
  );
}
