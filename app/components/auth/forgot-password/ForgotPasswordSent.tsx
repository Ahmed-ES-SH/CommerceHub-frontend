"use client";

import { MailCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type ForgotPasswordSentProps = { email: string; onTryAnother: () => void };

/*
  The confirmation that replaces the request form. Its heading takes focus
  on mount so keyboard and screen reader users land on the new state; the
  email is isolated left-to-right data inside the sentence.
*/
export default function ForgotPasswordSent({ email, onTryAnother }: ForgotPasswordSentProps) {
  const t = useTranslation("auth.forgotPassword");
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="grid gap-5">
      <span
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-pavement text-awning-cobalt"
        aria-hidden="true"
      >
        <MailCheck size={24} />
      </span>
      <div className="grid gap-2">
        <h2
          ref={headingRef}
          tabIndex={-1}
          id="forgot-password-sent-title"
          className="m-0 font-heading text-[1.7rem] leading-[1.1] font-[850] outline-none [font-stretch:120%] [&:lang(ar)]:leading-snug"
        >
          {t.sentTitle}
        </h2>
        <p className="m-0 max-w-[46ch] text-dusk-ink">
          {t.sentBefore}{" "}
          <bdi dir="ltr" className="font-semibold text-night-ink [overflow-wrap:anywhere]">
            {email}
          </bdi>
          {t.sentAfter}
        </p>
      </div>
      <PillButton variant="line" onClick={onTryAnother} className="w-full">
        {t.tryAnother}
      </PillButton>
    </div>
  );
}
