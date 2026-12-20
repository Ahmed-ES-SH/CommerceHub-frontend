"use client";

import { useId } from "react";
import { CircleAlert, User } from "lucide-react";
import AccountEmailDialog from "@/app/components/userDashboard/account/AccountEmailDialog";
import AccountEmailNotice from "@/app/components/userDashboard/account/AccountEmailNotice";
import AccountPanel from "@/app/components/userDashboard/account/AccountPanel";
import AccountPanelHeading from "@/app/components/userDashboard/account/AccountPanelHeading";
import PillButton from "@/app/components/global/PillButton";
import TextField from "@/app/components/global/form/TextField";
import type useAccountDetailsForm from "@/app/hooks/dashboard/useAccountDetailsForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type AccountDetailsPanelProps = {
  details: ReturnType<typeof useAccountDetailsForm>;
  /** A demo account cannot change its email (build notes 17). */
  demo: boolean;
};

/* "Your details": the name and the email, saved together. */
export default function AccountDetailsPanel({ details, demo }: AccountDetailsPanelProps) {
  const t = useTranslation("account");
  const { form, busy, formError } = details;
  const { errors } = form.formState;
  const saveHintId = useId();
  const saveHint = demo ? t.details.saveHintDemo : t.details.saveHint;

  const emailHint = chooseEmailHint();

  function chooseEmailHint() {
    if (demo) return t.demo.notice;
    if (details.unconfirmedEmail) return <AccountEmailNotice email={details.unconfirmedEmail} />;
    return t.details.emailHint;
  }

  return (
    <AccountPanel headingId="account-details-heading" tone="white">
      <AccountPanelHeading id="account-details-heading" icon={User}>
        {t.details.title}
      </AccountPanelHeading>
      <form method="post" noValidate onSubmit={details.submit} className="flex flex-1 flex-col gap-5">
        <TextField
          id="account-name"
          label={t.details.name}
          autoComplete="name"
          dir="auto"
          hint={t.details.nameHint}
          error={errors.name?.message}
          {...form.register("name")}
        />
        <TextField
          id="account-email"
          type="email"
          label={t.details.email}
          autoComplete="email"
          dir="ltr"
          autoCapitalize="none"
          spellCheck={false}
          disabled={demo}
          className="disabled:bg-pavement disabled:border-dashed disabled:opacity-100 disabled:text-dusk-ink"
          hint={emailHint}
          error={errors.email?.message}
          {...form.register("email")}
        />
        <div role="alert" className={formError ? undefined : "sr-only"}>
          {formError && (
            <p className="m-0 flex items-start gap-2 text-[0.92rem] font-semibold text-error-brick">
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
              <span>{formError}</span>
            </p>
          )}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
          <PillButton
            type="submit"
            variant="accent"
            className="min-h-12 max-sm:w-full"
            disabled={!details.dirty || busy}
            aria-busy={busy || undefined}
            aria-describedby={!details.dirty ? saveHintId : undefined}
          >
            {busy && !details.dialogOpen ? t.details.saving : t.details.save}
          </PillButton>
          {!details.dirty && (
            <p id={saveHintId} className="m-0 text-[0.92rem] text-dusk-ink">
              {saveHint}
            </p>
          )}
        </div>
      </form>
      <AccountEmailDialog
        open={details.dialogOpen}
        onOpenChange={details.setDialogOpen}
        email={details.newEmail}
        busy={busy}
        error={details.dialogError}
        onConfirm={details.confirmWithPassword}
      />
    </AccountPanel>
  );
}
