"use client";

import { Mail } from "lucide-react";
import Link from "next/link";
import AuthAccountChip from "@/app/components/auth/shared/AuthAccountChip";
import AuthCard from "@/app/components/auth/shared/AuthCard";
import AuthCardTitle from "@/app/components/auth/shared/AuthCardTitle";
import VerifyCodeInputs from "@/app/components/auth/verify-email/VerifyCodeInputs";
import VerifyEmailDone from "@/app/components/auth/verify-email/VerifyEmailDone";
import PillButton from "@/app/components/global/PillButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useSession } from "@/app/hooks/global/useSession";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useVerifyEmailForm } from "@/app/hooks/global/useVerifyEmailForm";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

const TITLE_ID = "verify-email-title";

/*
  The verify card. Six digits swap the form for the verified view; nothing is
  sent and no session changes. The address comes from the session, never from
  the page's address, and the resend button counts its wait down.
*/
export default function VerifyEmailForm() {
  const locale = useLocale();
  const t = useTranslation("auth.verifyEmail");
  const session = useSession();
  const form = useVerifyEmailForm();
  const { codeInput, error, resent, resendRef, secondsLeft, verified, verifying } = form;

  let errorText: string | undefined;
  if (error === "MISSING") errorText = t.codeError;
  else if (error === "WRONG_CODE") errorText = t.wrongCode;
  else if (error === "CODE_EXPIRED") errorText = t.expiredCode;

  const email = session.status === "signedIn" ? session.me.email : null;
  const changeHref = email
    ? routes.account(locale)
    : routes.login(locale, routes.account(locale));
  const countdown = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;

  if (verified) {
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

        {email && (
          <AuthAccountChip icon={<Mail className="size-[22px]" />} label={t.sentTo} email={email} />
        )}

        <form noValidate aria-labelledby={TITLE_ID} onSubmit={form.submit} className="grid gap-6">
          <VerifyCodeInputs codeInput={codeInput} error={errorText} onDigitChange={form.digitChanged} />
          <PillButton type="submit" variant="accent" className="w-full" disabled={verifying}>
            {verifying ? t.verifying : t.submit}
          </PillButton>
          <div className="grid">
            <PillButton
              ref={resendRef}
              variant="line"
              onClick={form.resend}
              className={cn("h-12 w-full", secondsLeft > 0 && "tnum")}
              disabled={secondsLeft > 0}
            >
              {secondsLeft > 0 ? formatMessage(t.resendIn, { time: countdown }) : t.resend}
            </PillButton>
            <p role="status" aria-live="polite" className="m-0 text-[0.92rem] font-semibold text-awning-cobalt">
              {resent && <span className="mt-2 block">{t.resent}</span>}
            </p>
          </div>
        </form>
      </div>

      <p className="m-0 mt-6 border-t border-kerb-line pt-5 text-[0.95rem]">
        {t.changePrompt}{" "}
        <Link href={changeHref} className="font-bold text-awning-cobalt underline underline-offset-4">
          {t.changeLink}
        </Link>
      </p>
    </AuthCard>
  );
}
