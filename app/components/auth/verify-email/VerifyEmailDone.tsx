"use client";

import { MailCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { pillButton } from "@/app/lib/global/pillButton";
import { cn } from "@/app/lib/global/utils";

/*
  The confirmation that replaces the code form. Its heading takes focus on
  mount so keyboard and screen reader users land on the new state; the one
  marigold action walks back onto the street.
*/
export default function VerifyEmailDone() {
  const locale = useLocale();
  const t = useTranslation("auth.verifyEmail");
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
          id="verify-email-done-title"
          className="m-0 font-heading text-[1.7rem] leading-[1.1] font-[850] outline-none [font-stretch:120%] [&:lang(ar)]:leading-snug"
        >
          {t.doneTitle}
        </h2>
        <p className="m-0 max-w-[46ch] text-dusk-ink">{t.doneBody}</p>
      </div>
      <Link href={`/${locale}`} className={cn(pillButton({ variant: "accent" }), "w-full")}>
        {t.doneCta}
      </Link>
    </div>
  );
}
