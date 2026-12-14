"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";

/* Room for the panels while the session is read, so the page does not jump. */
export default function AccountPanelsPlaceholder() {
  const t = useTranslation("account");

  return (
    <div role="status" aria-busy="true" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <span className="sr-only">{t.loading}</span>
      <div className="h-[420px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse lg:col-span-2" />
      <div className="h-[420px] rounded-2xl bg-pavement-deep motion-safe:animate-pulse" />
    </div>
  );
}
