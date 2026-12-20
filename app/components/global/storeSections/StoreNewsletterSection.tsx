"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import type { SectionContext } from "@/app/components/global/storeSections/storeSectionRegistry";
import PillButton from "@/app/components/global/PillButton";
import StoreHeading from "@/app/components/global/StoreHeading";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isEmailShaped } from "@/app/helpers/global/isEmailShaped";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useToast } from "@/app/hooks/global/useToast";
import { cn } from "@/app/lib/global/utils";
import type { NewsletterCtaSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

type StoreNewsletterSectionProps = SectionContext & {
  data: NewsletterCtaSectionProps;
  /** The phone's layout without the page's own margins, for a preview in a narrow panel. */
  narrow?: boolean;
};

// The API's limit for a newsletter email (spec 5.4).
const EMAIL_MAX_LENGTH = 255;

/*
  Newsletter signup (spec 5.4) in a panel the store owns: its tint with a
  10px band of its color. The vendor writes the heading, body and button
  label; the email field, consent line and errors are platform text. This
  demo sends nothing: a valid form shows a toast that says so and resets.
*/
export default function StoreNewsletterSection({
  store,
  sectionId,
  data,
  narrow = false,
}: StoreNewsletterSectionProps) {
  const t = useTranslation("storefront.newsletter");
  const { showToast } = useToast();
  const formId = useId();
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState({ email: false, consent: false });

  const headingId = `${sectionId}-heading`;
  const storeName = <bdi>{store.name}</bdi>;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    const next = {
      email: !isEmailShaped(email) || email.length > EMAIL_MAX_LENGTH,
      consent: !consentRef.current?.checked,
    };
    setErrors(next);
    if (next.email) return emailRef.current?.focus();
    if (next.consent) return consentRef.current?.focus();
    showToast(formatMessage(t.success, { store: isolate(store.name) }));
    form.reset();
  }

  return (
    <section
      aria-labelledby={headingId}
      className={cn(!narrow && "pt-section")}
    >
      <div className={cn(!narrow && "site-wrap")} style={storeThemeStyle(store.theme)}>
        <div
          className={cn(
            "grid grid-cols-2 items-end gap-x-14 gap-y-7 rounded-xl border-t-[10px] border-store bg-store-tint p-9 max-md:grid-cols-1 max-sm:p-6",
            narrow && "grid-cols-1 rounded-none p-6",
          )}
        >
          <div>
            <StoreHeading
              store={store}
              size="section"
              id={headingId}
              className={cn("max-w-[18ch]", narrow && "text-(length:--name-sm)")}
            >
              {data.heading}
            </StoreHeading>
            <p className="mt-3 max-w-[44ch]">
              <bdi>{data.body}</bdi>
            </p>
          </div>

          <form method="post" noValidate onSubmit={submit} aria-labelledby={headingId} className="grid gap-3">
            <label htmlFor={`${formId}-email`} className="text-[0.85rem] font-semibold">
              {t.emailLabel}
            </label>
            <div className={cn("flex gap-2.5 max-sm:flex-col", narrow && "flex-col")}>
              <input
                ref={emailRef}
                id={`${formId}-email`}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={EMAIL_MAX_LENGTH}
                dir="ltr"
                placeholder={t.emailPlaceholder}
                aria-invalid={errors.email}
                aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                onChange={() => errors.email && setErrors((current) => ({ ...current, email: false }))}
                className={cn(
                  "h-[46px] min-w-0 flex-1 rounded-full border-2 border-night-ink bg-canvas-white px-[18px] text-[1rem] text-night-ink placeholder:text-dusk-ink max-sm:flex-none",
                  narrow && "flex-none",
                  errors.email && "border-error-brick",
                )}
              />
              <PillButton type="submit" variant="line" className="h-[46px] px-[22px] text-[0.98rem]">
                <bdi>{data.button_label}</bdi>
              </PillButton>
            </div>
            {errors.email && (
              <p id={`${formId}-email-error`} className="text-[0.9rem] font-semibold text-error-brick">
                {t.errorEmail}
              </p>
            )}
            <label className="mt-1 flex items-start gap-2.5 text-[0.92rem]">
              <input
                ref={consentRef}
                name="consent"
                type="checkbox"
                aria-invalid={errors.consent}
                aria-describedby={errors.consent ? `${formId}-consent-error` : undefined}
                onChange={() => errors.consent && setErrors((current) => ({ ...current, consent: false }))}
                className="mt-[3px] size-[18px] shrink-0 cursor-pointer"
              />
              <span>{richMessage(t.consent, { store: storeName })}</span>
            </label>
            {errors.consent && (
              <p id={`${formId}-consent-error`} className="text-[0.9rem] font-semibold text-error-brick">
                {richMessage(t.errorConsent, { store: storeName })}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
