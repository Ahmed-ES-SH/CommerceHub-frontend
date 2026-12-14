"use client";

import { Check } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/*
  The rule under the field. The circle is empty until the password is long
  enough and holds a check after that, so the state is never the colour alone.
*/
export default function PasswordRuleHint({ met }: { met: boolean }) {
  const t = useTranslation("resetPassword");

  return (
    <p className="m-0 flex items-center gap-2 pt-1 text-[0.92rem] font-semibold text-night-ink">
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-5 shrink-0 items-center justify-center rounded-full",
          met ? "bg-night-ink text-canvas-white" : "border-2 border-night-ink",
        )}
      >
        {met && <Check className="size-3.5" focusable="false" />}
      </span>
      <span className="sr-only">{met ? t.ruleMet : t.ruleNotMet}</span>
      <span>{t.rule}</span>
    </p>
  );
}
