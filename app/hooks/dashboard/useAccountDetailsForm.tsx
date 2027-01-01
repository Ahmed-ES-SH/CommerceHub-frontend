"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  updateAccountDetails,
  type UpdateAccountDetailsResult,
} from "@/app/helpers/dashboard/updateAccountDetails";
import { authFailureText } from "@/app/helpers/global/authFailureText";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import {
  createAccountDetailsSchema,
  type AccountDetailsValues,
} from "@/app/lib/dashboard/accountSchema";
import type { Me } from "@/app/lib/global/me";

type Failure = Extract<UpdateAccountDetailsResult, { ok: false }>;

/*
  The "Your details" form (build notes 17). Changing only the name saves at
  once. Changing the email asks for the password first, in a dialog. Both go
  in one request, so they are saved together or not at all.
*/
export default function useAccountDetailsForm(me: Me) {
  const t = useTranslation("account");
  const failures = useTranslation("auth.failures");
  const locale = useLocale();
  const { showToast } = useToast();
  // What the API has, as far as this form knows: only what differs from it is sent.
  const [saved, setSaved] = useState<AccountDetailsValues>({ name: me.name, email: me.email });
  const form = useForm<AccountDetailsValues>({
    resolver: zodResolver(createAccountDetailsSchema(t.details.errors)),
    defaultValues: saved,
    mode: "onChange",
  });
  const focusField = useFocusRequest<keyof AccountDetailsValues>(form.setFocus);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [dialogError, setDialogError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const newEmail = useWatch({ control: form.control, name: "email" });

  // The API keeps addresses in lower case, so a change of case alone is no change.
  function isNewEmail(email: string): boolean {
    return email.trim().toLowerCase() !== saved.email.toLowerCase();
  }

  function failureText(failure: Failure): string {
    if (failure.code === "TOO_MANY") {
      return authFailureText({ kind: "tooMany", seconds: failure.seconds }, failures, locale);
    }
    if (failure.code === "WRONG_PASSWORD") return t.errors.wrongPassword;
    if (failure.code === "DEMO_RESTRICTED") return t.demo.notice;
    if (failure.code === "DEMO_READ_ONLY") return t.demo.readOnly;
    return t.details.errors.saveFailed;
  }

  function showFailure(failure: Failure) {
    if (failure.code === "EMAIL_TAKEN") {
      setDialogOpen(false);
      form.setError("email", { message: t.details.errors.emailTaken });
      // The field can't take the focus while the dialog is open, and closing the
      // dialog gives the focus back to Save.
      focusField("email");
      return;
    }
    // While the dialog is open the failure shows in it, so a wrong password can be retyped.
    if (dialogOpen) setDialogError(failureText(failure));
    else setFormError(failureText(failure));
  }

  async function save(values: AccountDetailsValues, currentPassword: string | null) {
    const name = values.name.trim();
    setBusy(true);
    setFormError(null);
    setDialogError(null);
    const answer = await updateAccountDetails(
      {
        ...(name !== saved.name && { name }),
        ...(currentPassword !== null && { email: values.email.trim(), current_password: currentPassword }),
      },
      locale,
    );
    setBusy(false);
    if (!answer.ok) return showFailure(answer);

    const next = { name: answer.data.name, email: answer.data.email };
    setSaved(next);
    form.reset(next);
    setDialogOpen(false);
    showToast(currentPassword === null ? t.details.saved : t.details.emailChanged, null);
  }

  const submit = form.handleSubmit(async (values) => {
    if (!isNewEmail(values.email)) return save(values, null);
    setDialogError(null);
    setDialogOpen(true);
  });

  async function confirmWithPassword(password: string) {
    if (!password) {
      setDialogError(t.emailDialog.passwordMissing);
      return;
    }
    await form.handleSubmit((values) => save(values, password))();
  }

  return {
    form,
    submit,
    busy,
    formError,
    dirty: form.formState.isDirty,
    unconfirmedEmail: me.email_verified_at === null ? me.email : null,
    dialogOpen,
    dialogError,
    newEmail: newEmail.trim(),
    setDialogOpen,
    confirmWithPassword,
  };
}
