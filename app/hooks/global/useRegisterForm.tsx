"use client";

import { useRef, useState, type FormEvent } from "react";
import { checkNewPassword } from "@/app/helpers/global/passwordRules";
import { postAuth, type AuthAnswer } from "@/app/helpers/global/postAuth";
import { registerDestination } from "@/app/helpers/global/registerDestination";
import type { BffFailure } from "@/app/helpers/global/sendToBff";
import { validateEmail, type EmailError } from "@/app/helpers/global/validateCredentials";
import { useLocale } from "@/app/hooks/global/useLocale";
import { writeStoreDraft } from "@/app/lib/global/storeDraftStore";
import type { AccountType } from "@/app/lib/global/accountType";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";
import { STORE_NAME_MAX, studioFaces, studioSwatches } from "@/app/lib/global/studioOptions";

/** The data model, Account: a name is required and at most 120 characters. */
const NAME_MAX = 120;

/** What is wrong with each field right now. */
export type RegisterFieldErrors = {
  name?: "nameMissing" | "nameTooLong";
  email?: EmailError | "emailTaken";
  password?: "passwordMissing" | "passwordTooShort";
  storeName?: "storeNameMissing" | "storeNameTooLong";
};

type RegisterValues = {
  name: string;
  email: string;
  password: string;
  storeName: string;
  accountType: AccountType;
};

function checkName(name: string): RegisterFieldErrors["name"] {
  const trimmed = name.trim();
  if (!trimmed) return "nameMissing";
  if (trimmed.length > NAME_MAX) return "nameTooLong";
  return undefined;
}

function checkStoreName(storeName: string): RegisterFieldErrors["storeName"] {
  const trimmed = storeName.trim();
  if (!trimmed) return "storeNameMissing";
  if (trimmed.length > STORE_NAME_MAX) return "storeNameTooLong";
  return undefined;
}

function checkPassword(password: string): RegisterFieldErrors["password"] {
  const problem = checkNewPassword(password);
  if (problem?.kind === "empty") return "passwordMissing";
  if (problem) return "passwordTooShort";
  return undefined;
}

/* The whole form at once; an empty object means every field is fine. */
function validateRegister(values: RegisterValues): RegisterFieldErrors {
  const errors: RegisterFieldErrors = {};
  const nameError = checkName(values.name);
  if (nameError) errors.name = nameError;
  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;
  const passwordError = checkPassword(values.password);
  if (passwordError) errors.password = passwordError;
  if (values.accountType === "vendor") {
    const storeNameError = checkStoreName(values.storeName);
    if (storeNameError) errors.storeName = storeNameError;
  }
  return errors;
}

/*
  The fields that the API refused, though the form has checked them. An email
  is then usually in use, and now and then mistyped in a way the form lets
  through; the API doesn't say which, so the text covers both.
*/
function refusedFields(fields: string[]): RegisterFieldErrors {
  const errors: RegisterFieldErrors = {};
  if (fields.includes("name")) errors.name = "nameTooLong";
  if (fields.includes("email")) errors.email = "emailTaken";
  if (fields.includes("password")) errors.password = "passwordTooShort";
  return errors;
}

/*
  State and behaviour of the registration form.
  - The fields are checked on submit; after the first submit each field is
    re-checked as it changes, so an error clears the moment it is fixed.
  - The first invalid field takes focus.
  - Switching the account type keeps everything that was typed.
  - The account type decides which page opens next. It is not sent: an account
    becomes a seller's when it opens a store.
  - Success signs the new account in and opens its next page as a new document.
*/
export function useRegisterForm(initialType: AccountType) {
  const locale = useLocale();
  const [accountType, setAccountType] = useState<AccountType>(initialType);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [storeName, setStoreName] = useState("");
  const [storeColor, setStoreColor] = useState<string>(studioSwatches[0].color);
  const [storeFace, setStoreFace] = useState<StoreFaceId>(studioFaces[0].face);
  const [errors, setErrors] = useState<RegisterFieldErrors>({});
  const [failure, setFailure] = useState<BffFailure | null>(null);
  const [checkAsTyped, setCheckAsTyped] = useState(false);
  const [pending, setPending] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const storeNameRef = useRef<HTMLInputElement>(null);

  function changeAccountType(value: string) {
    setAccountType(value === "vendor" ? "vendor" : "shopper");
  }

  function changeName(value: string) {
    setName(value);
    if (checkAsTyped) setErrors((current) => ({ ...current, name: checkName(value) }));
  }

  function changeEmail(value: string) {
    setEmail(value);
    if (checkAsTyped) setErrors((current) => ({ ...current, email: validateEmail(value) }));
  }

  function changePassword(value: string) {
    setPassword(value);
    if (checkAsTyped) setErrors((current) => ({ ...current, password: checkPassword(value) }));
  }

  function changeStoreName(value: string) {
    setStoreName(value);
    if (checkAsTyped) setErrors((current) => ({ ...current, storeName: checkStoreName(value) }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const found = validateRegister({ name, email, password, storeName, accountType });
    setErrors(found);
    setCheckAsTyped(true);
    setFailure(null);
    if (Object.keys(found).length > 0) return focusFirst(found);

    setPending(true);
    const account = { name: name.trim(), email: email.trim(), password };
    void postAuth("/bff/auth/register", account, locale).then(handleAnswer);
  }

  function focusFirst(found: RegisterFieldErrors) {
    if (found.name) nameRef.current?.focus();
    else if (found.email) emailRef.current?.focus();
    else if (found.password) passwordRef.current?.focus();
    else if (found.storeName) storeNameRef.current?.focus();
  }

  function handleAnswer(answer: AuthAnswer) {
    if (!answer.ok) {
      setPending(false);
      if ("failure" in answer) return setFailure(answer.failure);
      const refused = refusedFields(answer.fields);
      if (Object.keys(refused).length === 0) return setFailure({ kind: "unexpected" });
      setErrors(refused);
      return focusFirst(refused);
    }
    if (accountType === "vendor") {
      writeStoreDraft({ name: storeName.trim(), color: storeColor, face: storeFace });
    }
    const search = new URLSearchParams(window.location.search);
    window.location.replace(registerDestination(locale, search, accountType));
  }

  return {
    accountType,
    name,
    email,
    password,
    storeName,
    storeColor,
    storeFace,
    errors,
    failure,
    pending,
    nameRef,
    emailRef,
    passwordRef,
    storeNameRef,
    changeAccountType,
    changeName,
    changeEmail,
    changePassword,
    changeStoreName,
    changeStoreColor: setStoreColor,
    changeStoreFace: setStoreFace,
    submit,
  };
}

export type RegisterFormState = ReturnType<typeof useRegisterForm>;
