"use client";

import { Lightbulb } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

// The note under the steps: a way to remember a password that is hard to guess.
export default function ResetPasswordTip() {
  const t = useTranslation("resetPassword");

  return (
    <div className="rounded-xl bg-canvas-white p-4">
      <div className="flex items-center gap-3.5">
        <Lightbulb className="size-6 shrink-0 text-night-ink" aria-hidden="true" focusable="false" />
        <p className="m-0 text-balance text-[0.92rem] leading-snug text-night-ink">{t.tip}</p>
      </div>
    </div>
  );
}
