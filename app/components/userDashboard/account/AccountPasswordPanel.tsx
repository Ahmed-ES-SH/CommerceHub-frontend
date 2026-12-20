"use client";

import Link from "next/link";
import { CircleAlert, KeyRound } from "lucide-react";
import AccountDemoNotice from "@/app/components/userDashboard/account/AccountDemoNotice";
import AccountPanel from "@/app/components/userDashboard/account/AccountPanel";
import AccountPanelHeading from "@/app/components/userDashboard/account/AccountPanelHeading";
import PasswordField from "@/app/components/global/form/PasswordField";
import PillButton from "@/app/components/global/PillButton";
import type useAccountPasswordForm from "@/app/hooks/dashboard/useAccountPasswordForm";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

type AccountPasswordPanelProps = {
  password: ReturnType<typeof useAccountPasswordForm>;
  demo: boolean;
};

/*
  "Password": the current one and the new one. A demo account sees the
  reason in words and no fields, so the locked panel stays short (build
  notes 17).
*/
export default function AccountPasswordPanel({ password, demo }: AccountPasswordPanelProps) {
  const t = useTranslation("account");
  const locale = useLocale();

  if (demo) {
    return (
      <AccountPanel headingId="account-password-heading" tone="white">
        <AccountPanelHeading id="account-password-heading" icon={KeyRound}>
          {t.password.title}
        </AccountPanelHeading>
        <AccountDemoNotice />
      </AccountPanel>
    );
  }

  const { form, busy, formError } = password;
  const { errors } = form.formState;

  return (
    <AccountPanel headingId="account-password-heading" tone="white">
      <div className="flex flex-col gap-2">
        <AccountPanelHeading id="account-password-heading" icon={KeyRound}>
          {t.password.title}
        </AccountPanelHeading>
        <p className="m-0 text-[0.95rem] text-dusk-ink">{t.password.devicesHint}</p>
      </div>
      <form method="post" noValidate onSubmit={password.submit} className="flex flex-1 flex-col gap-5">
        <PasswordField
          id="account-current-password"
          label={t.password.current}
          autoComplete="current-password"
          error={errors.current_password?.message}
          {...form.register("current_password")}
        />
        <PasswordField
          id="account-new-password"
          label={t.password.next}
          autoComplete="new-password"
          hint={t.password.nextHint}
          error={errors.new_password?.message}
          {...form.register("new_password")}
        />
        <div role="alert" className={formError ? undefined : "sr-only"}>
          {formError && (
            <p className="m-0 flex items-start gap-2 text-[0.92rem] font-semibold text-error-brick">
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
              <span>{formError}</span>
            </p>
          )}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2">
          <PillButton
            type="submit"
            variant="line"
            className="min-h-12 px-7 max-sm:w-full"
            disabled={busy}
            aria-busy={busy || undefined}
          >
            {busy ? t.password.changing : t.password.change}
          </PillButton>
          <Link
            href={routes.forgotPassword(locale)}
            className="inline-flex min-h-11 items-center text-[0.92rem] font-bold text-awning-cobalt-deep underline underline-offset-4"
          >
            {t.password.forgot}
          </Link>
        </div>
      </form>
    </AccountPanel>
  );
}
