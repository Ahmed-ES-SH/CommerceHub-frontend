"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Toast from "@/app/components/website/shared/Toast";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ToastContext } from "@/app/hooks/website/useToast";
import { routes } from "@/app/lib/website/routes";

const TOAST_MS = 3400;

// Holds the one toast of the website (DESIGN.md, Toast). Use useToast().
export default function ToastProvider({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const viewCart = useTranslation("common.toast.viewCart");
  const [toast, setToast] = useState({ message: "", visible: false });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showToast = useCallback((message: string) => {
    clearTimeout(timer.current);
    setToast({ message, visible: true });
    timer.current = setTimeout(() => setToast((current) => ({ ...current, visible: false })), TOAST_MS);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const api = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext value={api}>
      {children}
      <Toast message={toast.message} visible={toast.visible} linkLabel={viewCart} linkHref={routes.cart(locale)} />
    </ToastContext>
  );
}
