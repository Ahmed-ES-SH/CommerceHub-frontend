"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import VerifyCodeInputs from "@/app/components/auth/verify-email/VerifyCodeInputs";
import VerifyEmailDone from "@/app/components/auth/verify-email/VerifyEmailDone";
import PillButton from "@/app/components/global/PillButton";
import { CODE_LENGTH, useCodeInput } from "@/app/hooks/global/useCodeInput";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type VerifyEmailFormProps = { labelledBy: string };

/*
  The verify card. Six digits swap the form for the verified view; nothing is
  sent and no session changes. Once the error is shown it clears as soon as
  the code is complete again. Resend clears the boxes and reports politely.
*/
export default function VerifyEmailForm({ labelledBy }: VerifyEmailFormProps) {
  const locale = useLocale();
  const t = useTranslation("auth.verifyEmail");
  const codeInput = useCodeInput();
  const [submitted, setSubmitted] = useState(false);
  const [verified, setVerified] = useState(false);
  const [resent, setResent] = useState(false);

  const complete = codeInput.code.length === CODE_LENGTH;
  const error = submitted && !complete ? t.codeError : undefined;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (!complete) {
      const empty = codeInput.digits.findIndex((digit) => digit === "");
      codeInput.focus(empty === -1 ? CODE_LENGTH - 1 : empty);
      return;
    }
    setVerified(true);
  }

  function resend() {
    codeInput.reset();
    setSubmitted(false);
    setResent(true);
  }

  return (
    <section className="flex flex-col">
      <div className="rounded-t-2xl rounded-b-md border border-kerb-line bg-canvas-white p-6 sm:p-8">
        {verified ? (
          <VerifyEmailDone />
        ) : (
          <div className="grid gap-7">
            <div className="grid gap-2">
              <h2 className="m-0 font-heading text-[1.7rem] leading-[1.1] font-[850] [font-stretch:120%] [&:lang(ar)]:leading-snug">
                {t.formTitle}
              </h2>
              <p className="m-0 max-w-[46ch] text-dusk-ink">{t.formHint}</p>
            </div>

            <form noValidate aria-labelledby={labelledBy} onSubmit={submit} className="grid gap-6">
              <VerifyCodeInputs codeInput={codeInput} error={error} />
              <PillButton type="submit" variant="accent" className="w-full">
                {t.submit}
              </PillButton>
              <div className="grid gap-2">
                <PillButton variant="line" onClick={resend} className="h-12 w-full">
                  {t.resend}
                </PillButton>
                <p
                  role="status"
                  aria-live="polite"
                  className="m-0 min-h-[1.55em] text-[0.92rem] font-semibold text-awning-cobalt"
                >
                  {resent ? t.resent : ""}
                </p>
              </div>
            </form>
          </div>
        )}

        <p className="m-0 mt-6 border-t border-kerb-line pt-5 text-[0.95rem]">
          {t.changePrompt}{" "}
          <Link href={`/${locale}/register`} className="font-bold text-awning-cobalt underline underline-offset-4">
            {t.changeLink}
          </Link>
        </p>
      </div>

      {/* The card stands on a Night Ink kerb and the Pavement Deep road. */}
      <div className="-mx-2 h-3 rounded-sm bg-night-ink" aria-hidden="true" />
      <div className="-mx-2 h-4 rounded-b-sm bg-pavement-deep" aria-hidden="true" />
    </section>
  );
}
