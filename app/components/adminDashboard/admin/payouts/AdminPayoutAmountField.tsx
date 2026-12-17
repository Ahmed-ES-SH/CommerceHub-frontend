import type { ComponentProps, ReactNode } from "react";
import FieldWrapper, { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import { cn } from "@/app/lib/global/utils";

type AdminPayoutAmountFieldProps = Omit<ComponentProps<"input">, "id"> & {
  id: string;
  label: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
};

/* The amount field: a dollar prefix that stays on the left in both languages. */
export default function AdminPayoutAmountField({
  id,
  label,
  error,
  hint,
  className,
  ...props
}: AdminPayoutAmountFieldProps) {
  return (
    <FieldWrapper
      id={id}
      label={label}
      error={error}
      hint={hint}
      describedBy={props["aria-describedby"]}
    >
      {(controlProps) => (
        <div dir="ltr" className="relative col-span-2">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-[0.95rem] font-semibold text-dusk-ink"
          >
            $
          </span>
          <input
            {...props}
            {...controlProps}
            dir="ltr"
            className={cn(FIELD_CONTROL_CLASS, "h-12 ps-7 text-start", className)}
          />
        </div>
      )}
    </FieldWrapper>
  );
}
