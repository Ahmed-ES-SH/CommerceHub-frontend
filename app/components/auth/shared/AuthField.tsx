import type { ComponentProps, ReactNode } from "react";
import AuthError from "@/app/components/auth/shared/AuthError";
import { cn } from "@/app/lib/global/utils";

export type AuthFieldProps = Omit<ComponentProps<"input">, "id"> & {
  id: string;
  label: ReactNode;
  /** Shown under the input in Error Brick and linked with aria-describedby. */
  error?: ReactNode;
  /** A small control at the end of the label row, such as "Show" on a password. */
  labelAction?: ReactNode;
};

/*
  A labelled text field on Pavement (DESIGN.md, Inputs / Fields): white fill,
  1.5px Dusk Ink border, 10px radius, 48px tall. Focus adds the cobalt ring;
  an error turns the border Error Brick, sets aria-invalid and links the
  message. Pass dir="ltr" for emails and passwords.
*/
export default function AuthField({
  id,
  label,
  error,
  labelAction,
  className,
  "aria-describedby": describedBy,
  ...props
}: AuthFieldProps) {
  const errorId = `${id}-error`;
  const describedByIds = [describedBy, error ? errorId : undefined].filter(Boolean).join(" ");

  return (
    // The label action sits after the input in the DOM, so Tab reaches the
    // input first, and is placed in the label row by the grid.
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2">
      <label htmlFor={id} className="col-start-1 row-start-1 min-h-6 text-[0.9rem] font-semibold">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedByIds || undefined}
        className={cn(
          "col-span-2 h-12 w-full rounded-[10px] border-[1.5px] border-dusk-ink bg-canvas-white px-3.5 text-base text-night-ink transition-colors duration-150",
          "focus-visible:border-awning-cobalt",
          "aria-invalid:border-error-brick aria-invalid:border-2",
          className,
        )}
        {...props}
      />
      {labelAction && <div className="col-start-2 row-start-1 flex justify-end">{labelAction}</div>}
      {error && (
        <AuthError id={errorId} className="col-span-2">
          {error}
        </AuthError>
      )}
    </div>
  );
}
