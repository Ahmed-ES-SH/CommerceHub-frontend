"use client";

import { useId } from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import type { SectionContext } from "@/app/components/global/storeSections/storeSectionRegistry";
import PillButton from "@/app/components/global/PillButton";
import StoreHeading from "@/app/components/global/StoreHeading";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { NEWSLETTER_EMAIL_MAX_LENGTH, useNewsletterSignUp } from "@/app/hooks/global/useNewsletterSignUp";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";
import type { NewsletterCtaSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

type StoreNewsletterSectionProps = SectionContext & {
  data: NewsletterCtaSectionProps;
  /** The phone's layout without the page's own margins, for a preview in a narrow panel. */
  narrow?: boolean;
};

/*
  Newsletter signup (spec 5.4) in a panel the store owns: its tint with a
  10px band of its color. The vendor writes the heading, body and button
  label; the email field, consent line, errors and answers are platform text.
  A preview draws it inert, so nobody signs up from a dashboard.
*/
export default function StoreNewsletterSection({
  store,
  locale,
  sectionId,
  data,
  narrow = false,
}: StoreNewsletterSectionProps) {
  const t = useTranslation("storefront.newsletter");
  const formId = useId();
  const { emailRef, consentRef, sending, errors, answer, submit, fieldChanged } = useNewsletterSignUp(
    store.slug,
    locale,
  );

  const headingId = `${sectionId}-heading`;
  const storeName = <bdi>{store.name}</bdi>;
  const joined = answer?.kind === "joined";

  function problemText() {
    if (!answer || answer.kind === "joined") return null;
    if (answer.kind === "tooMany") return formatPlural(t.tooMany, Math.ceil(answer.seconds / 60), locale);
    return richMessage(t[answer.kind], { store: storeName });
  }
  const problem = problemText();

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
                maxLength={NEWSLETTER_EMAIL_MAX_LENGTH}
                dir="ltr"
                placeholder={t.emailPlaceholder}
                // What is on screen stays what was sent.
                readOnly={sending}
                aria-invalid={errors.email}
                aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                onChange={() => fieldChanged("email")}
                className={cn(
                  "h-[46px] min-w-0 flex-1 rounded-full border-2 border-night-ink bg-canvas-white px-[18px] text-[1rem] text-night-ink placeholder:text-dusk-ink max-sm:flex-none",
                  narrow && "flex-none",
                  errors.email && "border-error-brick",
                )}
              />
              {/* aria-disabled, not disabled: the pressed button keeps the focus while it sends. */}
              <PillButton
                type="submit"
                variant="line"
                aria-disabled={sending}
                aria-busy={sending}
                className="h-[46px] px-[22px] text-[0.98rem]"
              >
                {sending && (
                  <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" focusable="false" />
                )}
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
                onChange={() => fieldChanged("consent")}
                className="mt-[3px] size-[18px] shrink-0 cursor-pointer"
              />
              <span>{richMessage(t.consent, { store: storeName })}</span>
            </label>
            {errors.consent && (
              <p id={`${formId}-consent-error`} className="text-[0.9rem] font-semibold text-error-brick">
                {richMessage(t.errorConsent, { store: storeName })}
              </p>
            )}
            {/* Both lines are always here, so that a message arriving later is read out. */}
            <p
              role="status"
              className={cn("flex items-start gap-2 text-[0.92rem] font-semibold", !joined && "sr-only")}
            >
              {sending && t.sending}
              {joined && (
                <>
                  <CircleCheck className="mt-0.5 size-[18px] shrink-0" aria-hidden="true" focusable="false" />
                  <span>{richMessage(t.joined, { store: storeName })}</span>
                </>
              )}
            </p>
            <p
              role="alert"
              className={cn(
                "flex items-start gap-2 text-[0.92rem] font-semibold text-error-brick",
                !problem && "sr-only",
              )}
            >
              {problem && (
                <>
                  <CircleAlert className="mt-0.5 size-[18px] shrink-0" aria-hidden="true" focusable="false" />
                  <span>{problem}</span>
                </>
              )}
            </p>
            {/*
              A trap for bots, which fill in every field: a sign-up that holds it
              saves nothing. No person, browser or password manager may fill it in.
              "off" doesn't stop them all, so each manager also gets its own
              attribute (1Password, LastPass, Bitwarden, Dashlane).
            */}
            <div aria-hidden="true" className="sr-only">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                data-1p-ignore
                data-lpignore="true"
                data-bwignore
                data-form-type="other"
              />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
