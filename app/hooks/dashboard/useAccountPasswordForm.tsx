"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { changeAccountPassword } from "@/app/helpers/dashboard/changeAccountPassword";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import {
  createAccountPasswordSchema,
  type AccountPasswordValues,
} from "@/app/lib/dashboard/accountSchema";

const EMPTY: AccountPasswordValues = { current_password: "", new_password: "" };

/*
  The "Password" form (build notes 17). After saving both fields are empty
  again; this device stays signed in and the others are signed out. A wrong
  current password shows under that field, a refused new one under its own.
*/
export default function useAccountPasswordForm(scenario: string) {
  const t = useTranslation("account");
  const { showToast } = useToast();
  const form = useForm<AccountPasswordValues>({
    resolver: zodResolver(createAccountPasswordSchema(t.password.errors)),
    defaultValues: EMPTY,
    mode: "onChange",
  });
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const submit = form.handleSubmit(async (values) => {
    setBusy(true);
    setFormError(null);
    try {
      const answer = await changeAccountPassword({
        currentPassword: values.current_password,
        newPassword: values.new_password,
        scenario,
      });
      if (answer.ok) {
        form.reset(EMPTY);
        showToast(t.password.changed, null);
        return;
      }
      if (answer.code === "WRONG_PASSWORD") {
        form.setError(
          "current_password",
          { message: t.errors.wrongPassword },
          { shouldFocus: true },
        );
      } else if (answer.code === "SAME_PASSWORD") {
        form.setError("new_password", { message: t.password.errors.same }, { shouldFocus: true });
      } else if (answer.code === "TOO_MANY") {
        setFormError(t.errors.tooMany);
      } else if (answer.code === "DEMO_RESTRICTED") {
        setFormError(t.demo.notice);
      } else {
        setFormError(t.password.errors.saveFailed);
      }
    } finally {
      setBusy(false);
    }
  });

  return { form, submit, busy, formError, dirty: form.formState.isDirty };
}
