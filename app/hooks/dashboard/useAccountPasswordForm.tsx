"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  changeAccountPassword,
  type ChangeAccountPasswordResult,
} from "@/app/helpers/dashboard/changeAccountPassword";
import { authFailureText } from "@/app/helpers/global/authFailureText";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import {
  createAccountPasswordSchema,
  type AccountPasswordValues,
} from "@/app/lib/dashboard/accountSchema";

type Failure = Extract<ChangeAccountPasswordResult, { ok: false }>;

const EMPTY: AccountPasswordValues = { current_password: "", new_password: "" };

/*
  The "Password" form (build notes 17). After saving both fields are empty
  again; this device stays signed in and the others are signed out. A wrong
  current password shows under that field, a refused new one under its own.
*/
export default function useAccountPasswordForm() {
  const t = useTranslation("account");
  const failures = useTranslation("auth.failures");
  const locale = useLocale();
  const { showToast } = useToast();
  const form = useForm<AccountPasswordValues>({
    resolver: zodResolver(createAccountPasswordSchema(t.password.errors)),
    defaultValues: EMPTY,
    mode: "onChange",
  });
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  function showFailure(failure: Failure) {
    if (failure.code === "WRONG_PASSWORD") {
      form.setError("current_password", { message: t.errors.wrongPassword }, { shouldFocus: true });
    } else if (failure.code === "SAME_PASSWORD") {
      form.setError("new_password", { message: t.password.errors.same }, { shouldFocus: true });
    } else if (failure.code === "TOO_MANY") {
      setFormError(authFailureText({ kind: "tooMany", seconds: failure.seconds }, failures, locale));
    } else if (failure.code === "DEMO_RESTRICTED") setFormError(t.demo.notice);
    else setFormError(t.password.errors.saveFailed);
  }

  const submit = form.handleSubmit(async (values) => {
    setBusy(true);
    setFormError(null);
    const answer = await changeAccountPassword(
      { password: values.new_password, current_password: values.current_password },
      locale,
    );
    setBusy(false);
    if (!answer.ok) return showFailure(answer);
    form.reset(EMPTY);
    showToast(t.password.changed, null);
  });

  return { form, submit, busy, formError, dirty: form.formState.isDirty };
}
