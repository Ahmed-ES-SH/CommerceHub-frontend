"use client";

import { useCallback } from "react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useToast } from "@/app/hooks/global/useToast";

/** Handles the server's demo refusal after an action's final step, and closes its dialog if it has one. */
export function useAdminDemoReadOnly() {
  const message = useTranslation("adminFrame.demoReadOnlyMessage");
  const { showToast } = useToast();

  return useCallback((code: string, closeDialog?: () => void): boolean => {
    if (code !== "DEMO_READ_ONLY") return false;
    closeDialog?.();
    showToast(message, null);
    return true;
  }, [message, showToast]);
}
