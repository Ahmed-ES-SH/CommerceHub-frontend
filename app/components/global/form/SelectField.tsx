import type { ComponentProps, ReactNode } from "react";
import FieldWrapper from "@/app/components/global/form/FieldWrapper";
import { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import { cn } from "@/app/lib/global/utils";

export type SelectFieldProps = Omit<ComponentProps<"select">, "id"> & {
  id: string;
  label: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
  labelAction?: ReactNode;
};

export default function SelectField({
  id,
  label,
  error,
  hint,
  labelAction,
  className,
  "aria-describedby": describedBy,
  children,
  ...props
}: SelectFieldProps) {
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
        <select
          {...props}
          {...controlProps}
          className={cn(FIELD_CONTROL_CLASS, "col-span-2 h-12", className)}
        >
          {children}
        </select>
      )}
    </FieldWrapper>
  );
}
