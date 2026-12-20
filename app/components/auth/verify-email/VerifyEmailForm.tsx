"use client";

import { Mail } from "lucide-react";
import Link from "next/link";
import AuthAccountChip from "@/app/components/auth/shared/AuthAccountChip";
import AuthCard from "@/app/components/auth/shared/AuthCard";
import AuthCardTitle from "@/app/components/auth/shared/AuthCardTitle";
import AuthError from "@/app/components/auth/shared/AuthError";
import VerifyCodeInputs from "@/app/components/auth/verify-email/VerifyCodeInputs";
import VerifyEmailDone from "@/app/components/auth/verify-email/VerifyEmailDone";
import VerifyResend from "@/app/components/auth/verify-email/VerifyResend";
import PillButton from "@/app/components/global/PillButton";
import { authFailureText } from "@/app/helpers/global/authFailureText";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useSession } from "@/app/hooks/global/useSession";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useVerifyEmailForm } from "@/app/hooks/global/useVerifyEmailForm";
import type { Me } from "@/app/lib/global/me";
import { routes } from "@/app/lib/global/routes";

const TITLE_ID = "verify-email-title";

const ERROR_KEY = {
  MISSING: "codeError",
  WRONG_CODE: "wrongCode",
  CODE_EXPIRED: "expiredCode",
} as const;

type VerifyEmailFormProps = {
  /** The person the server let in, for the time until the browser has asked itself. */
  initialPerson: Pick<Me, "email" | "email_verified_at">;
};

/*
  The verify card. The session holds the address and whether it is confirmed,
  so a right code swaps the form for the verified view, and an address that
  is confirmed already never asks for a code.
*/
export default function VerifyEmailForm({ initialPerson }: VerifyEmailFormProps) {
  const locale = useLocale();
  const t = useTranslation("auth.verifyEmail");
  const failures = useTranslation("auth.failures");
  const session = useSession();
  const form = useVerifyEmailForm();
  const { codeInput, error, failure, verifying } = form;
  const person = session.status === "signedIn" ? session.me : initialPerson;

  if (person.email_verified_at !== null) {
    return (
      <AuthCard>
        <VerifyEmailDone />
      </AuthCard>
    );
  }

  return (
    <AuthCard>
      <div className="grid gap-7">
        <div className="grid gap-2">
          <AuthCardTitle id={TITLE_ID}>{t.title}</AuthCardTitle>
          <p className="m-0 max-w-[46ch] text-dusk-ink">{t.formHint}</p>
        </div>

        <AuthAccountChip icon={<Mail className="size-[22px]" />} label={t.sentTo} email={person.email} />

        <form method="post" noValidate aria-labelledby={TITLE_ID} onSubmit={form.submit} className="grid gap-6">
          <VerifyCodeInputs
            codeInput={codeInput}
            error={error ? t[ERROR_KEY[error]] : undefined}
            onDigitChange={form.digitChanged}
          />
          {/* The live region is there before the words arrive, so the reason is announced. */}
          <div role="alert" className={failure ? undefined : "sr-only"}>
            {failure && <AuthError>{authFailureText(failure, failures, locale)}</AuthError>}
          </div>
          <PillButton type="submit" variant="accent" className="w-full" disabled={verifying}>
            {verifying ? t.verifying : t.submit}
          </PillButton>
          <VerifyResend
            buttonRef={form.resendRef}
            status={form.resendStatus}
            secondsLeft={form.secondsLeft}
            onResend={form.resend}
          />
        </form>
      </div>

      <p className="m-0 mt-6 border-t border-kerb-line pt-5 text-[0.95rem]">
        {t.changePrompt}{" "}
        <Link
          href={routes.account(locale)}
          className="font-bold text-awning-cobalt underline underline-offset-4"
        >
          {t.changeLink}
        </Link>
      </p>
    </AuthCard>
  );
}
