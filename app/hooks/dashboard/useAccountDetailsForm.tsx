"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { changeAccountEmail } from "@/app/helpers/dashboard/changeAccountEmail";
import { updateAccountDetails } from "@/app/helpers/dashboard/updateAccountDetails";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import {
  createAccountDetailsSchema,
  type AccountDetailsValues,
} from "@/app/lib/dashboard/accountSchema";
import type { AccountFailureCode } from "@/app/lib/dashboard/accountTypes";
import { getSessionSnapshot, writeSession, type Me } from "@/app/lib/global/mockSession";

type Options = {
  me: Me;
  /** False when a review state stands in for the person: the session stays as it is. */
  signedIn: boolean;
  scenario: string;
  emailConfirmed: boolean;
  changedEmail: string | null;
  onEmailChanged: (email: string) => void;
};

/*
  The "Your details" form (build notes 17). Changing only the name saves at
  once. Changing the email asks for the password first, in a dialog; the new
  address then counts as not confirmed. The session in the browser takes the
  new name and email, so the header shows them.
*/
export default function useAccountDetailsForm({
  me,
  signedIn,
  scenario,
  emailConfirmed,
  changedEmail,
  onEmailChanged,
}: Options) {
  const t = useTranslation("account");
  const { showToast } = useToast();
  const form = useForm<AccountDetailsValues>({
    resolver: zodResolver(createAccountDetailsSchema(t.details.errors)),
    defaultValues: { name: me.name, email: me.email },
    mode: "onChange",
  });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [dialogError, setDialogError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const newEmail = useWatch({ control: form.control, name: "email" });
  const unconfirmedEmail = changedEmail ?? (emailConfirmed ? null : me.email);

  function keepSession(next: Partial<Pick<Me, "name" | "email">>) {
    if (!signedIn) return;
    // `me` may be a review state (its own store, is_demo): only name and email are ours to change.
    const current = getSessionSnapshot();
    if (current.status === "signedIn") writeSession({ ...current.me, ...next });
  }

  function failureText(code: AccountFailureCode): string {
    if (code === "WRONG_PASSWORD") return t.errors.wrongPassword;
    if (code === "TOO_MANY") return t.errors.tooMany;
    if (code === "DEMO_RESTRICTED") return t.demo.notice;
    return t.details.errors.saveFailed;
  }

  // Each step answers whether the next one may go on; a failure has already been shown.
  async function saveName(name: string): Promise<boolean> {
    const answer = await updateAccountDetails(name, scenario);
    if (!answer.ok) {
      report(failureText(answer.code));
      return false;
    }
    keepSession({ name });
    // The name stays saved even if the email is refused: the form compares against it from now on.
    form.reset({ name, email: me.email }, { keepValues: true });
    return true;
  }

  async function saveEmail(name: string, email: string, password: string): Promise<boolean> {
    const answer = await changeAccountEmail(email, password, scenario);
    if (answer.ok) {
      keepSession({ name, email });
      onEmailChanged(email);
      return true;
    }
    if (answer.code === "EMAIL_TAKEN") {
      setDialogOpen(false);
      form.setError("email", { message: t.details.errors.emailTaken }, { shouldFocus: true });
    } else {
      report(failureText(answer.code));
    }
    return false;
  }

  async function save(values: AccountDetailsValues, password: string | null) {
    const name = values.name.trim();
    const email = values.email.trim();
    setBusy(true);
    setFormError(null);
    setDialogError(null);
    try {
      if (name !== me.name && !(await saveName(name))) return;
      const emailChanged = password !== null && email !== me.email;
      if (emailChanged && !(await saveEmail(name, email, password))) return;
      form.reset({ name, email });
      setDialogOpen(false);
      showToast(emailChanged ? t.details.emailChanged : t.details.saved, null);
    } finally {
      setBusy(false);
    }
  }

  // While the dialog is open the failure shows in it, so a wrong password can be retyped.
  function report(message: string) {
    if (dialogOpen) setDialogError(message);
    else setFormError(message);
  }

  const submit = form.handleSubmit(async (values) => {
    if (values.email.trim() === me.email) {
      await save(values, null);
      return;
    }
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
    unconfirmedEmail,
    dialogOpen,
    dialogError,
    newEmail: newEmail.trim(),
    setDialogOpen,
    confirmWithPassword,
  };
}
