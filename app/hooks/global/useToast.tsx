"use client";

import { createContext, useContext } from "react";

export type ToastApi = {
  /** Shows a message for 3.4 s, announced politely (DESIGN.md, Toast). */
  showToast: (message: string, link?: ToastLink | null) => void;
};

export type ToastLink = { label: string; href: string };

export const ToastContext = createContext<ToastApi | null>(null);

/** Needs <ToastProvider> (mounted by the website layout). */
export function useToast(): ToastApi {
  const toast = useContext(ToastContext);
  if (!toast) throw new Error("useToast() needs <ToastProvider> above it");
  return toast;
}
