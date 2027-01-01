"use client";

import { useRef, useState, type FormEvent } from "react";
import { postAuth, type AuthAnswer } from "@/app/helpers/global/postAuth";
import { roleOf } from "@/app/helpers/global/roleOf";
import type { BffFailure } from "@/app/helpers/global/sendToBff";
import { signInDestination } from "@/app/helpers/global/signInDestination";
import {
  validateCredentials,
  validateEmail,
  validatePassword,
  type CredentialErrors,
} from "@/app/helpers/global/validateCredentials";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { DemoAccount } from "@/app/lib/global/demoAccounts";
import type { DemoRole } from "@/app/lib/global/demoRoles";

/*
  State and behaviour of the sign-in form.
  - Fields are checked on submit; after the first submit each field is
    re-checked as it changes, so an error clears the moment it is fixed.
  - The first invalid field takes focus.
  - fill() copies a demo account into the form and moves focus to "Sign in".
  - Success opens a safe ?next= path or the role's home (signInDestination)
    as a new document, so no page that was prepared for a visitor who was not
    signed in is shown again. The form stays pending until it is there.
*/
export function useSignInForm() {
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Chooses between a cookie that stays and one that ends with the browser.
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<CredentialErrors>({});
  const [wrongCredentials, setWrongCredentials] = useState(false);
  const [failure, setFailure] = useState<BffFailure | null>(null);
  const [checkAsTyped, setCheckAsTyped] = useState(false);
  const [filledRole, setFilledRole] = useState<DemoRole | null>(null);
  const [pending, setPending] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

  function changeEmail(value: string) {
    setEmail(value);
    setWrongCredentials(false);
    setFilledRole(null);
    if (checkAsTyped) setErrors((current) => ({ ...current, email: validateEmail(value) }));
  }

  function changePassword(value: string) {
    setPassword(value);
    setWrongCredentials(false);
    setFilledRole(null);
    if (checkAsTyped) setErrors((current) => ({ ...current, password: validatePassword(value) }));
  }

  function fill(account: DemoAccount) {
    setEmail(account.email);
    setPassword(account.password);
    setErrors({});
    setWrongCredentials(false);
    setFailure(null);
    setFilledRole(account.role);
    submitRef.current?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const found = validateCredentials(email, password);
    setErrors(found);
    setCheckAsTyped(true);
    setWrongCredentials(false);
    setFailure(null);
    if (found.email) return emailRef.current?.focus();
    if (found.password) return passwordRef.current?.focus();

    setPending(true);
    void postAuth("/bff/auth/login", { email: email.trim(), password, remember }, locale).then(handleAnswer);
  }

  function handleAnswer(answer: AuthAnswer) {
    if (answer.ok) {
      const search = new URLSearchParams(window.location.search);
      window.location.replace(signInDestination(locale, roleOf(answer.me), search));
      return;
    }
    setPending(false);
    setFilledRole(null);
    // Any refused value counts: the API never says which of the two was wrong.
    if ("fields" in answer) setWrongCredentials(true);
    else setFailure(answer.failure);
  }

  return {
    email,
    password,
    remember,
    errors,
    wrongCredentials,
    failure,
    filledRole,
    pending,
    emailRef,
    passwordRef,
    submitRef,
    changeEmail,
    changePassword,
    changeRemember: setRemember,
    fill,
    submit,
  };
}

export type SignInForm = ReturnType<typeof useSignInForm>;
