"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type FormEvent } from "react";
import { mockSignIn } from "@/app/helpers/global/mockSignIn";
import { signInDestination } from "@/app/helpers/global/signInDestination";
import {
  validateCredentials,
  validateEmail,
  validatePassword,
  type CredentialErrors,
} from "@/app/helpers/global/validateCredentials";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { DemoAccount, DemoRole } from "@/app/lib/global/demoAccounts";

/*
  State and behaviour of the sign-in form.
  - Fields are checked on submit; after the first submit each field is
    re-checked as it changes, so an error clears the moment it is fixed.
  - The first invalid field takes focus.
  - fill() copies a demo account into the form and moves focus to "Sign in".
  - Success opens a safe ?next= path or the role's home (signInDestination).
    The transition keeps the pending state until that page has loaded.
*/
export function useSignInForm() {
  const locale = useLocale();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Held here only: the future BFF sign-in handler reads it to choose a
  // persistent or a session cookie. Nothing else consumes it yet.
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<CredentialErrors>({});
  const [wrongCredentials, setWrongCredentials] = useState(false);
  const [checkAsTyped, setCheckAsTyped] = useState(false);
  const [filledRole, setFilledRole] = useState<DemoRole | null>(null);
  const [pending, startTransition] = useTransition();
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
    if (found.email) return emailRef.current?.focus();
    if (found.password) return passwordRef.current?.focus();

    startTransition(async () => {
      const result = await mockSignIn(email, password);
      if (!result.ok) {
        setWrongCredentials(true);
        setFilledRole(null);
        return;
      }
      const search = new URLSearchParams(window.location.search);
      startTransition(() => router.replace(signInDestination(locale, result.role, search)));
    });
  }

  return {
    email,
    password,
    remember,
    errors,
    wrongCredentials,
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
