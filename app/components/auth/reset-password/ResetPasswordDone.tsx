"use client";

import { CircleCheck } from "lucide-react";
import type { RefObject } from "react";
import AuthCardTitle from "@/app/components/auth/shared/AuthCardTitle";
import PillLink from "@/app/components/global/PillLink";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

type ResetPasswordDoneProps = { titleRef: RefObject<HTMLHeadingElement | null> };

/*
  The card after the password was changed. The title takes focus so keyboard
  and screen reader users land on the result instead of the field that is gone.
*/
export default function ResetPasswordDone({ titleRef }: ResetPasswordDoneProps) {
  const locale = useLocale();
  const t = useTranslation("resetPassword");

  return (
    <div className="grid gap-5">
      <span
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-pavement text-awning-cobalt"
        aria-hidden="true"
      >
        <CircleCheck size={24} />
      </span>
      <div className="grid gap-2">
        <AuthCardTitle ref={titleRef} tabIndex={-1} id="reset-password-done-title">
          {t.changedTitle}
        </AuthCardTitle>
        <p className="m-0 max-w-[46ch] text-dusk-ink">{t.changedBody}</p>
      </div>
      <PillLink href={routes.login(locale)} variant="accent" className="w-full">
        {t.goToSignIn}
      </PillLink>
    </div>
  );
}
