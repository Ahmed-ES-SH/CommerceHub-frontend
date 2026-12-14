"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import FieldWrapper from "@/app/components/global/form/FieldWrapper";
import { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import { formatMoneyInput, parseMoneyCents } from "@/app/helpers/global/moneyInput";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

type NativeInputProps = Omit<ComponentProps<"input">, "id" | "type" | "value" | "defaultValue">;

export type MoneyFieldProps = NativeInputProps & {
  id: string;
  label: ReactNode;
  labelClassName?: string;
  value?: number | null;
  onValueChange?: (cents: number | null) => void;
  /** Sends NaN, not null, for text that is no amount, so an optional field can refuse it. */
  reportUnreadable?: boolean;
  error?: ReactNode;
  hint?: ReactNode;
  labelAction?: ReactNode;
};

export default function MoneyField({
  id,
  label,
  labelClassName,
  value,
  onValueChange,
  reportUnreadable = false,
  error,
  hint,
  labelAction,
  className,
  onChange,
  "aria-describedby": describedBy,
  ...props
}: MoneyFieldProps) {
  const currency = useTranslation("common.form.currency");
  const [text, setText] = useState(() => formatMoneyInput(value));
  const lastSentValue = useRef(value);
  const currencyId = `${id}-currency`;

  useEffect(() => {
    if (!Object.is(value, lastSentValue.current)) setText(formatMoneyInput(value));
    lastSentValue.current = value;
  }, [value]);

  return (
    <FieldWrapper
      id={id}
      label={label}
      labelClassName={labelClassName}
      error={error}
      hint={hint}
      labelAction={labelAction}
      describedBy={[describedBy, currencyId].filter(Boolean).join(" ")}
    >
      {(controlProps) => (
        <div className="relative col-span-2" dir="ltr">
          <input
            {...props}
            {...controlProps}
            type="text"
            inputMode="decimal"
            dir="ltr"
            value={text}
            onChange={(event) => {
              const typed = event.currentTarget.value;
              setText(typed);
              const unreadable = reportUnreadable && typed.trim() !== "" ? Number.NaN : null;
              const cents = parseMoneyCents(typed) ?? unreadable;
              lastSentValue.current = cents;
              onValueChange?.(cents);
              onChange?.(event);
            }}
            className={cn(FIELD_CONTROL_CLASS, "h-12 pe-16", className)}
          />
          <span id={currencyId} className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-sm text-dusk-ink">
            {currency}
          </span>
        </div>
      )}
    </FieldWrapper>
  );
}
