"use client";

import Link from "next/link";
import { Suspense } from "react";
import AuthError from "@/app/components/auth/shared/AuthError";
import AuthField from "@/app/components/auth/shared/AuthField";
import PasswordField from "@/app/components/global/form/PasswordField";
import SearchParamsReader from "@/app/components/global/SearchParamsReader";
import LoginDemoButton from "@/app/components/auth/login/LoginDemoButton";
import LoginDemoDialog from "@/app/components/auth/login/LoginDemoDialog";
import PillButton from "@/app/components/global/PillButton";
import { authFailureText } from "@/app/helpers/global/authFailureText";
import { registerLink } from "@/app/helpers/global/authLink";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { returnPath } from "@/app/helpers/global/signInDestination";
import { signInReason } from "@/app/helpers/global/signInReason";
import { useDemoAccountsDialog } from "@/app/hooks/global/useDemoAccountsDialog";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { SignInForm } from "@/app/hooks/global/useSignInForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DemoAccount } from "@/app/lib/global/demoAccounts";
import { routes } from "@/app/lib/global/routes";

const TITLE_ID = "login-form-title";
const HINT_CLASS = "mt-3 mb-7 max-w-[46ch] text-dusk-ink";
const LINK_CLASS = "font-bold text-awning-cobalt underline underline-offset-4";

type LoginFormProps = {
  form: SignInForm;
  /** Null when the demo is off: the page then offers none. */
  demoAccounts: readonly DemoAccount[] | null;
};

/*
  The form panel: "Sign in", the email and password fields, the remember-me
  checkbox and the forgot link in one row, then the one marigold action
  (DESIGN.md, Market Light Rule) with the polite demo status line under it.
  Field errors sit under their fields; a wrong email or password, or a request
  that failed, is one form-level alert above the button. The demo
  accounts open in a dialog from the line button below the action.
*/
export default function LoginForm({ form, demoAccounts }: LoginFormProps) {
  const locale = useLocale();
  const t = useTranslation("auth.login");
  const fields = useTranslation("auth.fields");
  const failures = useTranslation("auth.failures");
  const roles = useTranslation("auth.demo.roles");
  const [demoOpen, setDemoOpen] = useDemoAccountsDialog();
  const { errors, pending, emailRef, passwordRef, submitRef } = form;

  const emailError =
    errors.email && formatMessage(fields.errors[errors.email], { example: isolate("name@example.com") });

  function formError(): string | null {
    if (form.wrongCredentials) return demoAccounts ? t.errors.wrong : t.errors.wrongNoDemo;
    return form.failure && authFailureText(form.failure, failures, locale);
  }
  const formErrorText = formError();

  // A return path from another page says why this page opened; otherwise the
  // normal hint stays under the title.
  function hintFor(query: string): string {
    const reason = signInReason(returnPath(new URLSearchParams(query)));
    if (!reason) return t.formHint;
    if (reason.key === "order") {
      return formatMessage(t.reasons.order, { number: isolate(reason.number) });
    }
    return t.reasons[reason.key];
  }

  return (
    <div className="p-6 sm:p-8 lg:p-10">
      <h1 id={TITLE_ID} className="text-headline">
        {t.title}
      </h1>
      <Suspense fallback={<p className={HINT_CLASS}>{t.formHint}</p>}>
        <SearchParamsReader>{(query) => <p className={HINT_CLASS}>{hintFor(query)}</p>}</SearchParamsReader>
      </Suspense>

      {/* method="post": a submit before the page is interactive must not put the password in the address. */}
      <form
        method="post"
        noValidate
        aria-labelledby={TITLE_ID}
        aria-busy={pending}
        onSubmit={form.submit}
        className="grid gap-6"
      >
        <AuthField
          ref={emailRef}
          id="login-email"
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
          error={emailError}
        />
        <PasswordField
          ref={passwordRef}
          id="login-password"
          name="password"
          autoComplete="current-password"
          label={fields.password}
          value={form.password}
          readOnly={pending}
          onChange={(event) => form.changePassword(event.target.value)}
          error={errors.password && fields.errors[errors.password]}
        />
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <label
            htmlFor="login-remember"
            className="inline-flex cursor-pointer items-center gap-2.5 text-[0.92rem] text-dusk-ink"
          >
            <input
              id="login-remember"
              name="remember"
              type="checkbox"
              checked={form.remember}
              onChange={(event) => form.changeRemember(event.target.checked)}
              className="size-[18px] cursor-pointer rounded-[4px] border-[1.5px] border-dusk-ink accent-awning-cobalt"
            />
            {t.remember}
          </label>
          <Link
            href={routes.forgotPassword(locale)}
            className="text-[0.88rem] font-semibold text-awning-cobalt underline underline-offset-2 hover:text-awning-cobalt-deep"
          >
            {t.forgot}
          </Link>
        </div>
        <div role="alert">{formErrorText && <AuthError>{formErrorText}</AuthError>}</div>
        <div className="grid gap-3">
          <PillButton ref={submitRef} type="submit" variant="accent" className="w-full">
            {pending ? t.pending : t.submit}
          </PillButton>
          <p role="status" className="m-0 min-h-[1.55em] text-[0.92rem] text-dusk-ink">
            {form.filledRole && roles[form.filledRole].filled}
          </p>
        </div>
        {demoAccounts && <LoginDemoButton onClick={() => setDemoOpen(true)} />}
      </form>

      <p className="mt-6 border-t border-kerb-line pt-5 text-[0.95rem]">
        {t.noAccount}{" "}
        <Suspense fallback={<Link href={registerLink(locale)} className={LINK_CLASS}>{t.register}</Link>}>
          <SearchParamsReader>
            {(query) => (
              <Link
                href={registerLink(locale, returnPath(new URLSearchParams(query)))}
                className={LINK_CLASS}
              >
                {t.register}
              </Link>
            )}
          </SearchParamsReader>
        </Suspense>
      </p>

      {demoAccounts && (
        <LoginDemoDialog
          accounts={demoAccounts}
          open={demoOpen}
          onOpenChange={setDemoOpen}
          onUse={form.fill}
        />
      )}
    </div>
  );
}
