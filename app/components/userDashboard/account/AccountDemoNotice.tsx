"use client";

import { Info } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* Demo accounts are shared, so their email and password stay as they are (build notes 17). */
export default function AccountDemoNotice() {
  const t = useTranslation("account.demo");

  return (
    <p className="m-0 flex items-start gap-2.5 rounded-xl bg-pavement p-4 text-[0.95rem]">
      <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" focusable="false" />
      <span>{t.notice}</span>
    </p>
  );
}
