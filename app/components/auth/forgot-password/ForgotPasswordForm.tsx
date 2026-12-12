"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import ForgotPasswordSent from "@/app/components/auth/forgot-password/ForgotPasswordSent";
import AuthField from "@/app/components/auth/shared/AuthField";
import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { validateEmail, type EmailError } from "@/app/helpers/global/validateCredentials";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type ForgotPasswordFormProps = { labelledBy: string };

/*
  The reset card. A valid email swaps the request form for the sent view;
  nothing is sent and no session changes. The sent view takes focus, and
  "Try another email" brings the form back with the email field focused.
*/
export default function ForgotPasswordForm({ labelledBy }: ForgotPasswordFormProps) {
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
    <section className="flex flex-col">
      <div className="rounded-t-2xl rounded-b-md border border-kerb-line bg-canvas-white p-6 sm:p-8">
        {sentEmail !== null ? (
          <ForgotPasswordSent email={sentEmail} onTryAnother={tryAnother} />
        ) : (
          <div className="grid gap-7">
            <div className="grid gap-2">
              <h2
                className="m-0 font-heading text-[1.7rem] leading-[1.1] font-[850] [font-stretch:120%] [&:lang(ar)]:leading-snug"
              >
                {t.formTitle}
              </h2>
              <p className="m-0 max-w-[46ch] text-dusk-ink">{t.formHint}</p>
            </div>

            <form noValidate aria-labelledby={labelledBy} onSubmit={submit} className="grid gap-5">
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
              <PillButton type="submit" variant="accent" className="w-full">
                {t.submit}
              </PillButton>
            </form>
          </div>
        )}

        <p className="m-0 mt-6 border-t border-kerb-line pt-5 text-[0.95rem]">
          {t.backPrompt}{" "}
          <Link href={`/${locale}/login`} className="font-bold text-awning-cobalt underline underline-offset-4">
            {t.backLink}
          </Link>
        </p>
      </div>

      {/* The card stands on a Night Ink kerb and the Pavement Deep road. */}
      <div className="-mx-2 h-3 rounded-sm bg-night-ink" aria-hidden="true" />
      <div className="-mx-2 h-4 rounded-b-sm bg-pavement-deep" aria-hidden="true" />
    </section>
  );
}
