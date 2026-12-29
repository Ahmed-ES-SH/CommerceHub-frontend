"use client";

import { useRef, useState, type FormEvent } from "react";
import { isEmailShaped } from "@/app/helpers/global/isEmailShaped";
import { sendToBff, type BffAnswer } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";

/** The API's limit for a newsletter email (spec 5.4). */
export const NEWSLETTER_EMAIL_MAX_LENGTH = 255;

// Longer than /bff waits for the API, and still an end when the connection is lost.
const TIMEOUT_MS = 15_000;

/** What the form says about the sign-up it last sent. */
export type NewsletterAnswer =
  | { kind: "joined" | "closed" | "unconfirmed" }
  | { kind: "tooMany"; seconds: number };

type RefusedFields = { email: boolean; consent: boolean };

function readSignUp(form: HTMLFormElement) {
  const data = new FormData(form);
  return {
    email: String(data.get("email") ?? "").trim(),
    consent: data.has("consent"),
    website: String(data.get("website") ?? ""),
  };
}

function isAnyRefused({ email, consent }: RefusedFields): boolean {
  return email || consent;
}

/*
  The state of a store's newsletter form: the refused fields, the request and
  its answer. Sending the same sign-up twice is harmless, so every answer that
  can't be read asks for another try.
*/
export function useNewsletterSignUp(storeSlug: string, locale: Locale) {
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  // A second press can come before the state does, so the ref is the guard.
  const sendingRef = useRef(false);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<RefusedFields>({ email: false, consent: false });
  const [answer, setAnswer] = useState<NewsletterAnswer | null>(null);

  /** Shows the errors of the refused fields and focuses the first. */
  function markRefused(refused: RefusedFields) {
    setErrors(refused);
    if (refused.email) emailRef.current?.focus();
    else if (refused.consent) consentRef.current?.focus();
  }

  function showReply(reply: BffAnswer, form: HTMLFormElement) {
    if (reply.kind === "ok") {
      form.reset();
      return setAnswer({ kind: "joined" });
    }
    if (reply.kind === "refused") {
      if (reply.status === 404) return setAnswer({ kind: "closed" });
      const refused = { email: reply.fields.includes("email"), consent: reply.fields.includes("consent") };
      markRefused(refused);
      if (isAnyRefused(refused)) return;
    } else if (reply.failure.kind === "tooMany") {
      return setAnswer({ kind: "tooMany", seconds: reply.failure.seconds });
    }
    setAnswer({ kind: "unconfirmed" });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    const form = event.currentTarget;
    const signUp = readSignUp(form);
    const refused = {
      email: !isEmailShaped(signUp.email) || signUp.email.length > NEWSLETTER_EMAIL_MAX_LENGTH,
      consent: !signUp.consent,
    };
    setAnswer(null);
    markRefused(refused);
    if (isAnyRefused(refused)) return;

    sendingRef.current = true;
    setSending(true);
    const reply = await sendToBff({
      path: `/bff/stores/${storeSlug}/newsletter`,
      body: signUp,
      locale,
      timeoutMs: TIMEOUT_MS,
    });
    sendingRef.current = false;
    setSending(false);
    showReply(reply, form);
  }

  /** A change to a field takes away its error and the last answer. */
  function fieldChanged(field: keyof RefusedFields) {
    setAnswer(null);
    setErrors((current) => (current[field] ? { ...current, [field]: false } : current));
  }

  return { emailRef, consentRef, sending, errors, answer, submit, fieldChanged };
}
