"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { requestPasswordReset } from "@/app/helpers/global/requestPasswordReset";
import type { BffFailure } from "@/app/helpers/global/sendToBff";
import { validateEmail, type EmailError } from "@/app/helpers/global/validateCredentials";
import { useLocale } from "@/app/hooks/global/useLocale";

/*
  The state of the reset card: the email, the request, and the address it was
  sent for. `sentEmail` is set only after the API took the request. "Try
  another email" brings the form back with the email field focused.
*/
export function useForgotPasswordForm() {
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<EmailError | undefined>();
  const [failure, setFailure] = useState<BffFailure | null>(null);
  const [checkAsTyped, setCheckAsTyped] = useState(false);
  const [sending, setSending] = useState(false);
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef(false);

  useEffect(() => {
    if (returnFocus.current && sentEmail === null) {
      returnFocus.current = false;
      emailRef.current?.focus();
    }
  }, [sentEmail]);

  function changeEmail(value: string) {
    setEmail(value);
    if (checkAsTyped) setError(validateEmail(value));
  }

  function refuseEmail(problem: EmailError) {
    setError(problem);
    emailRef.current?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const found = validateEmail(email);
    setError(found);
    setFailure(null);
    setCheckAsTyped(true);
    if (found) return refuseEmail(found);

    const address = email.trim();
    setSending(true);
    const answer = await requestPasswordReset(address, locale);
    setSending(false);
    if (answer.ok) return setSentEmail(address);
    if (answer.emailRefused) return refuseEmail("emailInvalid");
    setFailure(answer.failure);
  }

  function tryAnother() {
    returnFocus.current = true;
    setSentEmail(null);
  }

  return { email, error, failure, sending, sentEmail, emailRef, changeEmail, submit, tryAnother };
}
