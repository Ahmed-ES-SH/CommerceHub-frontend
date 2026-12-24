"use client";

import type { ReactNode } from "react";
import DialogShell, { type DialogVariant } from "@/app/components/global/DialogShell";

type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  confirmLabel: string;
  busyLabel?: string;
  cancelLabel: string;
  closeLabel: string;
  onConfirm: () => void | Promise<void>;
  busy?: boolean;
  error?: string | null;
  variant?: DialogVariant;
};

/*
  Confirmation dialog for irreversible actions (cancelling orders, moving
  delivery forward, approving or reactivating stores). All copy arrives as props.
*/
export default function ConfirmDialog({
  confirmLabel,
  onConfirm,
  ...rest
}: ConfirmDialogProps) {
  return <DialogShell mode="confirm" primaryLabel={confirmLabel} onConfirm={onConfirm} {...rest} />;
}
