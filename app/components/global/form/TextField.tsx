import type { ComponentProps, ReactNode } from "react";
import FieldWrapper from "@/app/components/global/form/FieldWrapper";
import { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import { cn } from "@/app/lib/global/utils";

export type TextFieldProps = Omit<ComponentProps<"input">, "id"> & {
  id: string;
  label: ReactNode;
  labelClassName?: string;
  error?: ReactNode;
  hint?: ReactNode;
  labelAction?: ReactNode;
};

export default function TextField({
  id,
  label,
  labelClassName,
  error,
  hint,
  labelAction,
  className,
  "aria-describedby": describedBy,
  ...props
}: TextFieldProps) {
  return (
    <FieldWrapper
      id={id}
      label={label}
      labelClassName={labelClassName}
      error={error}
      hint={hint}
      labelAction={labelAction}
      describedBy={describedBy}
    >
      {(controlProps) => (
        <input
          {...props}
          {...controlProps}
          className={cn(FIELD_CONTROL_CLASS, "col-span-2 h-12", className)}
        />
      )}
    </FieldWrapper>
  );
}
