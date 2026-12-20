"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Toast from "@/app/components/global/Toast";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ToastContext, type ToastLink } from "@/app/hooks/global/useToast";
import { routes } from "@/app/lib/global/routes";
import { takeKeptToast } from "@/app/lib/global/toastAfterLoad";

const TOAST_MS = 3400;

// Holds the one toast of the website (DESIGN.md, Toast). Use useToast().
export default function ToastProvider({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const viewCart = useTranslation("common.toast.viewCart");
  const [toast, setToast] = useState<{ message: string; visible: boolean; link: ToastLink | null }>({
    message: "",
    visible: false,
    link: null,
  });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showToast = useCallback(
    (message: string, link?: ToastLink | null) => {
      clearTimeout(timer.current);
      setToast({
        message,
        visible: true,
        link: link === undefined ? { label: viewCart, href: routes.cart(locale) } : link,
      });
      timer.current = setTimeout(() => setToast((current) => ({ ...current, visible: false })), TOAST_MS);
    },
    [locale, viewCart],
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  // After the first paint, so the live region is there before its message.
  useEffect(() => {
    const opening = setTimeout(() => {
      const kept = takeKeptToast();
      if (kept) showToast(kept, null);
    });
    return () => clearTimeout(opening);
  }, [showToast]);

  const api = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext value={api}>
      {children}
      <Toast
        message={toast.message}
        visible={toast.visible}
        linkLabel={toast.link?.label}
        linkHref={toast.link?.href}
      />
    </ToastContext>
  );
}
