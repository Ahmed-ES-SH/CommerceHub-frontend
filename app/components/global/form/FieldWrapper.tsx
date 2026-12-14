import type { ReactNode } from "react";
import FieldError from "@/app/components/global/form/FieldError";
import { cn } from "@/app/lib/global/utils";

export const FIELD_CONTROL_CLASS =
  "w-full rounded-[10px] border-[1.5px] border-dusk-ink bg-canvas-white px-3.5 text-base text-night-ink transition-colors duration-150 focus-visible:border-awning-cobalt aria-invalid:border-error-brick aria-invalid:border-2 disabled:cursor-not-allowed disabled:opacity-50";

export type FieldControlA11yProps = {
  id: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};

export type FieldWrapperProps = {
  id: string;
  label: ReactNode;
  labelClassName?: string;
  error?: ReactNode;
  hint?: ReactNode;
  labelAction?: ReactNode;
  describedBy?: string;
  children: (controlProps: FieldControlA11yProps) => ReactNode;
};

/*
  Shared label, action, error and hint layout for form controls (matching
  AuthField): labelAction sits after the control in DOM order so Tab moves
  straight to the control while placing the action in the label row.
*/
export default function FieldWrapper({
  id,
  label,
  labelClassName,
  error,
  hint,
  labelAction,
  describedBy,
  children,
}: FieldWrapperProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedByIds = [describedBy, hint ? hintId : undefined, error ? errorId : undefined]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2">
      <label
        htmlFor={id}
        className={cn("col-start-1 row-start-1 min-h-6 text-[0.9rem] font-semibold", labelClassName)}
      >
        {label}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedByIds || undefined,
      })}
      {labelAction && <div className="col-start-2 row-start-1 flex justify-end">{labelAction}</div>}
      {error && (
        <FieldError id={errorId} className="col-span-2">
          {error}
        </FieldError>
      )}
      {hint && (
        <p id={hintId} className="col-span-2 m-0 text-[0.85rem] text-dusk-ink">
          {hint}
        </p>
      )}
    </div>
  );
}
