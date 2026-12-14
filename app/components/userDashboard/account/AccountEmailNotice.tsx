"use client";

import Link from "next/link";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

/*
  Under the email field after the address changed (build notes 17): not
  confirmed yet, with the way to the page that takes the code. Shopping and
  selling work without confirming.
*/
export default function AccountEmailNotice({ email }: { email: string }) {
  const t = useTranslation("account.details");
  const locale = useLocale();

  return (
    <>
      {richMessage(t.unconfirmed, {
        email: (
          <bdi dir="ltr" className="font-semibold">
            {email}
          </bdi>
        ),
      })}{" "}
      <Link
        href={routes.verifyEmail(locale)}
        className="inline-flex min-h-11 items-center font-bold text-awning-cobalt-deep underline underline-offset-4"
      >
        {t.confirmEmail}
      </Link>
    </>
  );
}
