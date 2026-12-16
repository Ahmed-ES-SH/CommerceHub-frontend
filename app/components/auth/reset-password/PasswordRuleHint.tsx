"use client";

import { Check, Minus } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/*
  The rule under the field. Until the password is long enough a dash and the
  words in Dusk Ink say it is still to do; after that a filled circle with a
  check says it is done. Both marks fill the same box, so the words stay put,
  and the state is never the colour alone.
*/
export default function PasswordRuleHint({ met }: { met: boolean }) {
  const t = useTranslation("resetPassword");

  return (
    <p className="m-0 flex items-center gap-2 pt-1 text-[0.92rem] font-semibold">
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-5 shrink-0 items-center justify-center",
          met ? "rounded-full bg-night-ink text-canvas-white" : "text-dusk-ink",
        )}
      >
        {met ? <Check className="size-3.5" focusable="false" /> : <Minus className="size-4" focusable="false" />}
      </span>
      <span className="sr-only">{met ? t.ruleMet : t.ruleNotMet}</span>
      <span className={met ? "text-night-ink" : "text-dusk-ink"}>{t.rule}</span>
    </p>
  );
}
