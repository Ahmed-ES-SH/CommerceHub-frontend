"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import ForgotPasswordSent from "@/app/components/auth/forgot-password/ForgotPasswordSent";
import AuthCard from "@/app/components/auth/shared/AuthCard";
import AuthCardTitle from "@/app/components/auth/shared/AuthCardTitle";
import AuthField from "@/app/components/auth/shared/AuthField";
import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { validateEmail, type EmailError } from "@/app/helpers/global/validateCredentials";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

const TITLE_ID = "forgot-password-title";

/*
  The reset card. A valid email swaps the request form for the sent view;
  nothing is sent and no session changes. The sent view takes focus, and
  "Try another email" brings the form back with the email field focused.
*/
export default function ForgotPasswordForm() {
  const locale = useLocale();
  const t = useTranslation("auth.forgotPassword");
  const fields = useTranslation("auth.fields");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<EmailError | undefined>();
  const [checkAsTyped, setCheckAsTyped] = useState(false);
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef(false);

  useEffect(() => {
    if (returnFocus.current && sentEmail === null) {
      returnFocus.current = false;
      emailRef.current?.focus();
    }
  }, [sentEmail]);

  function changeEmail(value: string) {
    setEmail(value);
    if (checkAsTyped) setError(validateEmail(value));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateEmail(email);
    setError(found);
    setCheckAsTyped(true);
    if (found) return emailRef.current?.focus();
    setSentEmail(email.trim());
  }

  function tryAnother() {
    returnFocus.current = true;
    setSentEmail(null);
  }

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

          <form noValidate aria-labelledby={TITLE_ID} onSubmit={submit} className="grid gap-5">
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
            <PillButton type="submit" variant="accent" className="w-full">
              {t.submit}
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
