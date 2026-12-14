"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { mockCheckResetLink } from "@/app/helpers/global/mockCheckResetLink";
import { mockResetPassword } from "@/app/helpers/global/mockResetPassword";
import {
  checkNewPassword,
  NEW_PASSWORD_MIN_LENGTH,
  type NewPasswordProblem,
} from "@/app/helpers/global/passwordRules";

/** What the card shows: the link is checked, the form, the result. */
export type ResetPasswordState = "checking" | "form" | "done" | "expired";

/** What is wrong with the password right now, if anything. */
export type PasswordProblem = NewPasswordProblem;

type ResetPasswordRequest = {
  email: string;
  token: string;
  scenario: string;
};

/*
  The state of the set-a-new-password card.

  The link is checked when the page opens. The password is checked on submit
  and again on every change after that, so an error clears the moment it is
  fixed. The focus follows the state: the password field when the link works,
  the title when the card changes to the result.
*/
export function useResetPasswordForm({ email, token, scenario }: ResetPasswordRequest) {
  const [link, setLink] = useState<"checking" | "valid" | "invalid">("checking");
  const [password, setPassword] = useState("");
  const [problem, setProblem] = useState<PasswordProblem | undefined>();
  const [checkAsTyped, setCheckAsTyped] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<"COULD_NOT_SAVE" | "TOO_MANY_TRIES" | undefined>();
  const passwordRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let active = true;
    void mockCheckResetLink({ token, email, scenario }).then((result) => {
      if (!active) return;
      if (!result.ok) {
        setLink("invalid");
        return;
      }
      setLink("valid");
    });
    return () => {
      active = false;
    };
  }, [email, scenario, token]);

  const state: ResetPasswordState =
    link === "checking" ? "checking" : link === "invalid" ? "expired" : saved ? "done" : "form";

  useEffect(() => {
    if (link === "valid") passwordRef.current?.focus();
  }, [link]);

  useEffect(() => {
    if (state === "done" || state === "expired") titleRef.current?.focus();
  }, [state]);

  function changePassword(value: string) {
    setPassword(value);
    if (checkAsTyped) setProblem(checkNewPassword(value));
  }

  function savePassword() {
    setSaving(true);
    setSaveError(undefined);
    void mockResetPassword({
      email,
      token,
      password,
      password_confirmation: password,
      scenario,
    }).then((result) => {
      setSaving(false);
      if (result.ok) {
        setSaved(true);
        return;
      }
      if (result.code === "LINK_EXPIRED") {
        setLink("invalid");
        return;
      }
      setSaveError(result.code);
    });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const found = checkNewPassword(password);
    setProblem(found);
    setCheckAsTyped(true);
    if (found) return passwordRef.current?.focus();

    savePassword();
  }

  return {
    state,
    email,
    password,
    problem,
    saving,
    saveError,
    ruleMet: password.length >= NEW_PASSWORD_MIN_LENGTH,
    passwordRef,
    titleRef,
    changePassword,
    submit,
  };
}

export type ResetPasswordFormState = ReturnType<typeof useResetPasswordForm>;
