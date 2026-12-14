import type { ComponentProps, ReactNode } from "react";
import FieldWrapper from "@/app/components/global/form/FieldWrapper";
import { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import { cn } from "@/app/lib/global/utils";

export type TextareaFieldProps = Omit<ComponentProps<"textarea">, "id"> & {
  id: string;
  label: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
  labelAction?: ReactNode;
};

export default function TextareaField({
  id,
  label,
  error,
  hint,
  labelAction,
  className,
  "aria-describedby": describedBy,
  ...props
}: TextareaFieldProps) {
  return (
    <FieldWrapper
      id={id}
      label={label}
      error={error}
      hint={hint}
      labelAction={labelAction}
      describedBy={describedBy}
    >
      {(controlProps) => (
        <textarea
          {...props}
          {...controlProps}
          className={cn(FIELD_CONTROL_CLASS, "col-span-2 min-h-28 py-3", className)}
        />
      )}
    </FieldWrapper>
  );
}
