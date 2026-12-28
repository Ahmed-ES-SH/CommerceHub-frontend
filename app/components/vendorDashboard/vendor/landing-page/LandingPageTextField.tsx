"use client";

import type { ChangeEvent, ReactNode } from "react";
import TextareaField from "@/app/components/global/form/TextareaField";
import TextField from "@/app/components/global/form/TextField";
import { sectionFieldId } from "@/app/helpers/dashboard/landingPageFocus";
import { countCharacters } from "@/app/helpers/global/countCharacters";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";
import { cn } from "@/app/lib/global/utils";

/*
  One text of a section (build notes 19), with its counter in the label's
  row. Nothing stops the typing: a text that is too long stays in the draft,
  and the message says what to shorten. The message appears once the seller
  has moved on, so a status line also reads it out.
*/
export default function LandingPageTextField({
  form,
  field,
  label,
  value,
  limit,
  hint,
  multiline = false,
  path = false,
  className,
  onChange,
  onLeave,
}: {
  form: SectionFormFields;
  /** The field's path in the section's props. */
  field: string;
  label: string;
  value: string | null;
  /** The most characters, shown by the counter; a link has no counter. */
  limit?: number;
  hint?: ReactNode;
  multiline?: boolean;
  /** An address, which reads left to right in both languages. */
  path?: boolean;
  className?: string;
  onChange: (value: string) => void;
  /** Runs before the field counts as left, for a value that is tidied then. */
  onLeave?: () => void;
}) {
  const t = useTranslation("landingPage.fields");
  const locale = useLocale();
  const id = sectionFieldId(form.sectionId, field);
  const counterId = `${id}-counter`;
  const error = form.errorOf(field);
  const used = countCharacters(value);

  const control = {
    id,
    label,
    error,
    hint,
    className,
    value: value ?? "",
    disabled: form.disabled,
    dir: path ? "ltr" : "auto",
    "aria-describedby": limit === undefined ? undefined : counterId,
    labelAction: limit !== undefined && (
      <span
        id={counterId}
        className={cn(
          "tnum text-[0.82rem] whitespace-nowrap text-dusk-ink",
          used > limit && "font-semibold text-error-brick",
        )}
      >
        {formatPlural(t.counter, limit, locale, { used: formatNumber(used, locale) })}
      </span>
    ),
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(event.target.value),
    onBlur: () => {
      onLeave?.();
      form.onLeave(field);
    },
  };

  return (
    <div>
      {multiline ? (
        <TextareaField {...control} />
      ) : (
        <TextField
          {...control}
          type="text"
          autoComplete="off"
          inputMode={path ? "url" : undefined}
          spellCheck={path ? false : undefined}
        />
      )}
      <p role="status" className="sr-only">
        {error && `${label}: ${error}`}
      </p>
    </div>
  );
}
