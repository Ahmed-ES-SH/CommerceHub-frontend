"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import RegisterVendorFields from "@/app/components/auth/register/RegisterVendorFields";
import AuthCard from "@/app/components/auth/shared/AuthCard";
import AuthError from "@/app/components/auth/shared/AuthError";
import AuthField from "@/app/components/auth/shared/AuthField";
import PasswordField from "@/app/components/global/form/PasswordField";
import PillButton from "@/app/components/global/PillButton";
import ChoiceCards from "@/app/components/global/form/ChoiceCards";
import { authFailureText } from "@/app/helpers/global/authFailureText";
import { loginLink } from "@/app/helpers/global/authLink";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { RegisterFormState } from "@/app/hooks/global/useRegisterForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type RegisterFormProps = {
  form: RegisterFormState;
  /** The id of the page heading, which labels the form. */
  labelledBy: string;
  /** The return path from the address, kept through the sign-in links; loginLink() checks it. */
  next?: string;
};

/*
  The card with the registration form: the account type, the details of the
  person, and for a vendor the store behind it. Field errors sit under their
  fields; a failure of the whole attempt is one line above the button.
*/
export default function RegisterForm({ form, labelledBy, next }: RegisterFormProps) {
  const locale = useLocale();
  const t = useTranslation("register");
  const fields = useTranslation("auth.fields");
  const failures = useTranslation("auth.failures");
  const { emailRef, errors, nameRef, passwordRef, pending } = form;

  function emailError(): ReactNode {
    if (!errors.email) return undefined;
    if (errors.email === "emailTaken") {
      return (
        <>
          {t.errors.emailTaken} {t.haveAccount}{" "}
          <Link
            href={loginLink(locale, next)}
            className="font-bold text-awning-cobalt underline underline-offset-4"
          >
            {t.signIn}
          </Link>
        </>
      );
    }
    return fields.errors[errors.email];
  }

  function passwordError(): ReactNode {
    if (!errors.password) return undefined;
    if (errors.password === "passwordMissing") return fields.errors.passwordMissing;
    return t.errors.passwordTooShort;
  }

  const failureMessage = form.failure && authFailureText(form.failure, failures, locale);

  function submitLabel(): string {
    if (pending) return t.pending;
    return form.accountType === "vendor" ? t.submitVendor : t.submitShopper;
  }

  return (
    <AuthCard>
      {/* method="post": a submit before the page is interactive must not put the password in the address. */}
      <form
        method="post"
        noValidate
        aria-labelledby={labelledBy}
        aria-busy={pending}
        onSubmit={form.submit}
        className="grid gap-4"
      >
        <ChoiceCards
          id="register-account-type"
          name="account-type"
          label={t.accountTypeLabel}
          value={form.accountType}
          onChange={(event) => form.changeAccountType(event.target.value)}
          options={[
            {
              value: "shopper",
              label: t.accountTypes.shopper.label,
              description: t.accountTypes.shopper.description,
            },
            {
              value: "vendor",
              label: t.accountTypes.vendor.label,
              description: t.accountTypes.vendor.description,
            },
          ]}
        />
        <AuthField
          ref={nameRef}
          id="register-name"
          name="name"
          type="text"
          dir="auto"
          autoComplete="name"
          label={t.nameLabel}
          value={form.name}
          readOnly={pending}
          onChange={(event) => form.changeName(event.target.value)}
          error={errors.name && t.errors[errors.name]}
        />
        <AuthField
          ref={emailRef}
          id="register-email"
          name="email"
          type="email"
          dir="ltr"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          label={fields.email}
          value={form.email}
          readOnly={pending}
          onChange={(event) => form.changeEmail(event.target.value)}
          error={emailError()}
        />
        <PasswordField
          ref={passwordRef}
          id="register-password"
          name="password"
          autoComplete="new-password"
          label={fields.password}
          value={form.password}
          readOnly={pending}
          onChange={(event) => form.changePassword(event.target.value)}
          hint={t.passwordHint}
          error={passwordError()}
        />
        {form.accountType === "vendor" && <RegisterVendorFields form={form} />}
        {/* The live region is there before the words arrive, so the reason is announced. */}
        <div role="alert">{failureMessage && <AuthError>{failureMessage}</AuthError>}</div>
        <PillButton type="submit" variant="accent" className="w-full" disabled={pending}>
          {submitLabel()}
        </PillButton>
      </form>

      <p className="m-0 mt-6 border-t border-kerb-line pt-5 text-[0.95rem]">
        {t.haveAccount}{" "}
        <Link href={loginLink(locale, next)} className="font-bold text-awning-cobalt underline underline-offset-4">
          {t.signIn}
        </Link>
      </p>
    </AuthCard>
  );
}
