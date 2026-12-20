"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  checkNewPassword,
  NEW_PASSWORD_MIN_LENGTH,
  passwordLength,
  type NewPasswordProblem,
} from "@/app/helpers/global/passwordRules";
import { saveNewPassword } from "@/app/helpers/global/saveNewPassword";
import { useLocale } from "@/app/hooks/global/useLocale";

/** What the card shows: the form, or the result. */
export type ResetPasswordState = "form" | "done" | "expired";

/*
  The state of the set-a-new-password card.

  Nothing checks the link when the page opens: the API tells only when the
  password is saved. A link without an address or a token is broken at once.
  The password is checked on submit and again on every change after that, so
  an error clears the moment it is fixed. The focus follows the state: the
  password field in the form, the title when the card changes to the result.
*/
export function useResetPasswordForm({ email, token }: { email: string; token: string }) {
  const locale = useLocale();
  const [state, setState] = useState<ResetPasswordState>(email && token ? "form" : "expired");
  const [password, setPassword] = useState("");
  const [problem, setProblem] = useState<NewPasswordProblem | undefined>();
  const [checkAsTyped, setCheckAsTyped] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<"COULD_NOT_SAVE" | "TOO_MANY_TRIES" | undefined>();
  const passwordRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state === "form") passwordRef.current?.focus();
    else titleRef.current?.focus();
  }, [state]);

  function changePassword(value: string) {
    setPassword(value);
    if (checkAsTyped) setProblem(checkNewPassword(value));
  }

  function refusePassword(found: NewPasswordProblem) {
    setProblem(found);
    passwordRef.current?.focus();
  }

  async function savePassword() {
    setSaving(true);
    const answer = await saveNewPassword({ email, token, password }, locale);
    setSaving(false);
    if (answer.ok) return setState("done");
    if (answer.code === "LINK_EXPIRED") return setState("expired");
    if (answer.code === "TOO_SHORT") return refusePassword({ kind: "tooShort", count: passwordLength(password) });
    setSaveError(answer.code);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const found = checkNewPassword(password);
    setProblem(found);
    setSaveError(undefined);
    setCheckAsTyped(true);
    if (found) return refusePassword(found);

    void savePassword();
  }

  return {
    state,
    email,
    password,
    problem,
    saving,
    saveError,
    ruleMet: passwordLength(password) >= NEW_PASSWORD_MIN_LENGTH,
    passwordRef,
    titleRef,
    changePassword,
    submit,
  };
}

export type ResetPasswordFormState = ReturnType<typeof useResetPasswordForm>;
