"use client";

import TextField from "@/app/components/global/form/TextField";
import { couponFieldIds } from "@/app/helpers/dashboard/couponFormFocus";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { UNREADABLE_DAY } from "@/app/lib/dashboard/couponFormSchema";

/*
  A whole day in the time zone of the browser. The browser hands over "" for a
  date that is only partly filled in, so the field asks whether something was
  typed: a forgotten year must not save a coupon that never ends. No change
  event comes for such a date, so it is also read on leaving and on Enter.
*/
export default function CouponFormDateField({
  form,
  name,
  label,
}: {
  form: CouponFormState;
  name: "startDay" | "endDay";
  label: string;
}) {
  const day = form.values[name] ?? form.saved[name];

  function read(input: HTMLInputElement) {
    const typed = input.validity.badInput ? UNREADABLE_DAY : input.value;
    if (typed !== day) form.changeDay(name, typed);
  }

  return (
    <TextField
      id={couponFieldIds[name]}
      label={label}
      error={form.errorOf(name)}
      type="date"
      lang={form.clock.locale}
      aria-describedby="coupon-date-hint"
      max="9999-12-31"
      value={day === UNREADABLE_DAY ? "" : day}
      onChange={(event) => read(event.currentTarget)}
      onKeyDown={(event) => {
        if (event.key === "Enter") read(event.currentTarget);
      }}
      onBlur={(event) => {
        read(event.currentTarget);
        // The end is compared with the start, so both are checked.
        form.leave("startDay", "endDay");
      }}
      readOnly={form.readOnly}
      className="tnum min-w-0"
    />
  );
}
