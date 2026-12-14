"use client";

import { Clock } from "lucide-react";
import type { RefObject } from "react";
import AuthCardTitle from "@/app/components/auth/shared/AuthCardTitle";
import PillLink from "@/app/components/global/PillLink";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

type ResetPasswordExpiredProps = { titleRef: RefObject<HTMLHeadingElement | null> };

/*
  The card for a link that expired, was used already or never worked. It says
  nothing about the address: a link that does not work must not say whose it
  was.
*/
export default function ResetPasswordExpired({ titleRef }: ResetPasswordExpiredProps) {
  const locale = useLocale();
  const t = useTranslation("resetPassword");

  return (
    <div className="grid gap-5">
      <span
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-pavement text-awning-cobalt"
        aria-hidden="true"
      >
        <Clock size={24} />
      </span>
      <div className="grid gap-2">
        <AuthCardTitle ref={titleRef} tabIndex={-1} id="reset-password-expired-title">
          {t.expiredTitle}
        </AuthCardTitle>
        <p className="m-0 max-w-[46ch] text-dusk-ink">{t.expiredBody}</p>
      </div>
      <PillLink href={routes.forgotPassword(locale)} variant="accent" className="w-full">
        {t.askForLink}
      </PillLink>
    </div>
  );
}
