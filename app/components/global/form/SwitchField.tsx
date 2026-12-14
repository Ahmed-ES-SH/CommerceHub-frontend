import type { ComponentProps, ReactNode } from "react";
import FieldWrapper from "@/app/components/global/form/FieldWrapper";
import { cn } from "@/app/lib/global/utils";

export type SwitchFieldProps = Omit<ComponentProps<"input">, "id" | "type"> & {
  id: string;
  label: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
};

export default function SwitchField({
  id,
  label,
  error,
  hint,
  className,
  "aria-describedby": describedBy,
  ...props
}: SwitchFieldProps) {
  return (
    <FieldWrapper id={id} label={label} error={error} hint={hint} describedBy={describedBy}>
      {(controlProps) => (
        <div className="col-span-2 flex min-h-11 items-center">
          <span className="relative inline-flex size-11 items-center justify-center">
            <input
              {...props}
              {...controlProps}
              type="checkbox"
              role="switch"
              className={cn("peer absolute inset-0 z-10 m-0 size-11 cursor-pointer opacity-0 disabled:cursor-not-allowed", className)}
            />
            <span
              aria-hidden="true"
              className="relative h-6 w-11 rounded-full border-2 border-dusk-ink bg-transparent transition-colors duration-150 before:absolute before:start-1 before:top-1/2 before:size-3 before:-translate-y-1/2 before:rounded-full before:bg-dusk-ink before:transition-transform before:duration-150 peer-checked:border-awning-cobalt peer-checked:bg-awning-cobalt peer-checked:before:bg-canvas-white peer-checked:before:translate-x-6 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-awning-cobalt peer-disabled:opacity-50 rtl:peer-checked:before:-translate-x-6 motion-reduce:transition-none motion-reduce:before:transition-none"
            />
          </span>
        </div>
      )}
    </FieldWrapper>
  );
}
