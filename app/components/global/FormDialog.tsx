"use client";

import type { FormEvent, ReactNode } from "react";
import DialogShell, { type DialogSize, type DialogVariant } from "@/app/components/global/DialogShell";

type FormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  submitLabel: string;
  busyLabel?: string;
  cancelLabel: string;
  closeLabel: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void | Promise<void>;
  busy?: boolean;
  primaryDisabled?: boolean;
  error?: string | null;
  variant?: DialogVariant;
  size?: DialogSize;
};

/*
  Form dialog (reject/suspend store, resolve alert, adjust stock). Wraps its
  children, error alert and buttons inside a native <form> in DialogShell.
*/
export default function FormDialog({ submitLabel, onSubmit, ...rest }: FormDialogProps) {
  return <DialogShell mode="form" primaryLabel={submitLabel} onSubmit={onSubmit} {...rest} />;
}
