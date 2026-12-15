"use client";

import type { ReactNode } from "react";
import FieldError from "@/app/components/global/form/FieldError";
import { itemGroupId } from "@/app/helpers/dashboard/landingPageFocus";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";

/*
  A list inside a section's form: its products, categories or questions. It
  counts as left when the focus goes out of the whole group, so its message
  waits like the ones of the text fields.
*/
export default function LandingPageItemGroup({
  form,
  field,
  label,
  counter,
  children,
}: {
  form: SectionFormFields;
  field: string;
  label: string;
  /** Such as "4 of 8 chosen". */
  counter: string;
  children: ReactNode;
}) {
  const id = itemGroupId(form.sectionId, field);
  const labelId = `${id}-label`;
  const errorId = `${id}-error`;
  const error = form.errorOf(field);

  return (
    <div
      id={id}
      role="group"
      tabIndex={-1}
      aria-labelledby={labelId}
      aria-describedby={error ? errorId : undefined}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) form.onLeave(field);
      }}
      className="flex flex-col gap-3"
    >
      <div className="flex items-baseline justify-between gap-2">
        <span id={labelId} className="text-[0.9rem] font-semibold">
          {label}
        </span>
        <span className="tnum text-[0.82rem] whitespace-nowrap text-dusk-ink">
          {counter}
        </span>
      </div>
      {children}
      {error && <FieldError id={errorId}>{error}</FieldError>}
      <p role="status" className="sr-only">
        {error && `${label}: ${error}`}
      </p>
    </div>
  );
}
