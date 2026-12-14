"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import {
  mockRegister,
  type AccountType,
  type RegisterResult,
} from "@/app/helpers/global/mockRegister";
import { checkNewPassword } from "@/app/helpers/global/passwordRules";
import { registerDestination } from "@/app/helpers/global/registerDestination";
import { validateEmail, type EmailError } from "@/app/helpers/global/validateCredentials";
import { useLocale } from "@/app/hooks/global/useLocale";
import { writeStoreDraft } from "@/app/lib/global/storeDraftStore";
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

/** Why the attempt failed, when the fields themselves were fine. */
export type RegisterFailure = "COULD_NOT_CREATE" | "TOO_MANY_TRIES";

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
  State and behaviour of the registration form.
  - The fields are checked on submit; after the first submit each field is
    re-checked as it changes, so an error clears the moment it is fixed.
  - The first invalid field takes focus.
  - Switching the account type keeps everything that was typed.
  - Success signs the new account in and opens its next page.
*/
export function useRegisterForm({
  initialType,
  scenario,
}: {
  initialType: AccountType;
  scenario: string;
}) {
  const locale = useLocale();
  const router = useRouter();
  const [accountType, setAccountType] = useState<AccountType>(initialType);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [storeName, setStoreName] = useState("");
  const [storeColor, setStoreColor] = useState<string>(studioSwatches[0].color);
  const [storeFace, setStoreFace] = useState<StoreFaceId>(studioFaces[0].face);
  const [errors, setErrors] = useState<RegisterFieldErrors>({});
  const [failure, setFailure] = useState<RegisterFailure | undefined>();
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
    setFailure(undefined);
    if (found.name) return nameRef.current?.focus();
    if (found.email) return emailRef.current?.focus();
    if (found.password) return passwordRef.current?.focus();
    if (found.storeName) return storeNameRef.current?.focus();

    createAccount();
  }

  function createAccount() {
    setPending(true);
    void mockRegister({
      name: name.trim(),
      email: email.trim(),
      password,
      accountType,
      scenario,
    }).then(handleCreated);
  }

  function handleCreated(result: RegisterResult) {
    if (!result.ok) {
      setPending(false);
      if (result.code === "EMAIL_TAKEN") {
        setErrors((current) => ({ ...current, email: "emailTaken" }));
        emailRef.current?.focus();
        return;
      }
      setFailure(result.code);
      return;
    }
    if (accountType === "vendor") {
      writeStoreDraft({ name: storeName.trim(), color: storeColor, face: storeFace });
    }
    router.replace(
      registerDestination(locale, new URLSearchParams(window.location.search), accountType),
    );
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
