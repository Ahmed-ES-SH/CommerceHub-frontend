"use client";

import { CircleAlert, X } from "lucide-react";
import { useEffect, useId, useRef, type FormEvent, type ReactNode } from "react";
import PillButton from "@/app/components/global/PillButton";
import { cn } from "@/app/lib/global/utils";

export type DialogVariant = "default" | "destructive";

/** "wide" holds a grid of choices, about 48rem (the landing page section picker). */
export type DialogSize = "default" | "wide";

type BaseDialogShellProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  cancelLabel: string;
  closeLabel: string;
  busy?: boolean;
  /** Turns the primary action off, for a form whose choices don't allow it yet. */
  primaryDisabled?: boolean;
  error?: ReactNode | null;
  variant?: DialogVariant;
  size?: DialogSize;
  children?: ReactNode;
};

type ConfirmModeProps = BaseDialogShellProps & {
  mode: "confirm";
  primaryLabel: string;
  busyLabel?: string;
  onConfirm: () => void | Promise<void>;
};

type FormModeProps = BaseDialogShellProps & {
  mode: "form";
  primaryLabel: string;
  busyLabel?: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void | Promise<void>;
};

/** Only the cancel button: the choices in the body act instead. */
type ChoicesModeProps = BaseDialogShellProps & {
  mode: "choices";
};

export type DialogShellProps = ConfirmModeProps | FormModeProps | ChoicesModeProps;

/*
  Shared native <dialog> shell for ConfirmDialog and FormDialog (following
  LoginDemoDialog). Native showModal() traps focus and renders the top-layer
  backdrop; Escape, backdrop clicks and close buttons are blocked while busy.
*/
export default function DialogShell(props: DialogShellProps) {
  const {
    open,
    onOpenChange,
    title,
    description,
    cancelLabel,
    closeLabel,
    busy = false,
    primaryDisabled = false,
    error,
    variant = "default",
    size = "default",
    children,
  } = props;

  // A dialog of choices asks nothing of the footer but a way out.
  const primaryLabel = props.mode === "choices" ? null : props.primaryLabel;
  const busyLabel = props.mode === "choices" ? undefined : props.busyLabel;

  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      openerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
      if (document.activeElement === document.body) openerRef.current?.focus();
    }
  }, [open]);

  // Keep focus anchored inside the modal if disabling buttons while busy drops it to <body>.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && busy && dialog?.open && document.activeElement === document.body) {
      dialog.focus();
    }
  }, [open, busy]);

  function requestClose() {
    if (!busy) onOpenChange(false);
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    if (props.mode !== "form") return;
    if (busy) {
      event.preventDefault();
      return;
    }
    props.onSubmit(event);
  }

  function handleConfirmClick() {
    if (props.mode !== "confirm" || busy || primaryDisabled) return;
    props.onConfirm();
  }

  const body = (
    <>
      {children}
      <div role="alert" aria-live="assertive" className={error ? undefined : "sr-only"}>
        {error && (
          <p className="m-0 flex items-start gap-2 text-[0.9rem] font-semibold text-error-brick">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" focusable="false" />
            <span className="min-w-0 wrap-anywhere">{error}</span>
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-end gap-3 pt-1 max-sm:flex-col-reverse max-sm:items-stretch">
        <PillButton
          type="button"
          variant="line"
          disabled={busy}
          onClick={requestClose}
          className="min-h-11"
        >
          {cancelLabel}
        </PillButton>
        {primaryLabel !== null && (
          <PillButton
            type={props.mode === "form" ? "submit" : "button"}
            variant="accent"
            disabled={busy || primaryDisabled}
            onClick={props.mode === "confirm" ? handleConfirmClick : undefined}
            className={cn(
              variant === "destructive" &&
                "border-error-brick bg-error-brick text-canvas-white hover:bg-error-brick/90",
            )}
          >
            {busy ? (busyLabel ?? primaryLabel) : primaryLabel}
          </PillButton>
        )}
      </div>
    </>
  );

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      aria-busy={busy || undefined}
      onCancel={(event) => {
        if (busy) event.preventDefault();
      }}
      onClose={() => {
        if (busy && open) {
          dialogRef.current?.showModal();
          return;
        }
        onOpenChange(false);
        if (document.activeElement === document.body) openerRef.current?.focus();
      }}
      onClick={(event) => {
        if (!busy && event.target === dialogRef.current) onOpenChange(false);
      }}
      className={cn(
        "m-auto max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-kerb-line bg-canvas-white p-0 text-night-ink backdrop:bg-night-ink/60",
        size === "wide" ? "w-[min(48rem,calc(100vw-2rem))]" : "w-[min(32rem,calc(100vw-2rem))]",
      )}
    >
      <div className="grid gap-5 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          {/* A long word without spaces, such as a coupon code, breaks instead of widening the dialog. */}
          <div className="min-w-0 wrap-anywhere">
            <h2 id={titleId} className="text-headline">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="mt-2 max-w-[46ch] text-dusk-ink">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            aria-label={closeLabel}
            disabled={busy}
            onClick={requestClose}
            className="-me-2 -mt-2 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-dusk-ink transition-colors duration-150 hover:bg-pavement hover:text-night-ink disabled:pointer-events-none disabled:opacity-50"
          >
            <X className="size-5" aria-hidden="true" focusable="false" />
          </button>
        </div>
        {props.mode === "form" ? (
          <form method="post" noValidate aria-busy={busy || undefined} onSubmit={handleFormSubmit} className="grid gap-5">
            {body}
          </form>
        ) : (
          <div className="grid gap-5">{body}</div>
        )}
      </div>
    </dialog>
  );
}
