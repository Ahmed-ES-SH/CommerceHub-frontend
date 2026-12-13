"use client";

import AuthError from "@/app/components/auth/shared/AuthError";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { CodeInput } from "@/app/hooks/global/useCodeInput";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

const LABEL_ID = "verify-code-label";
const ERROR_ID = "verify-code-error";

type VerifyCodeInputsProps = {
  codeInput: CodeInput;
  /** Shown under the boxes in Error Brick; marks every box invalid. */
  error?: string;
  /** Called after a box changes, so the card can drop a stale status line. */
  onDigitChange: () => void;
};

/*
  The six code boxes with their label (DESIGN.md, Inputs / Fields). The row is
  dir="ltr" in both languages, so the code always reads in typed order, and
  each box is a full 56px target.
*/
export default function VerifyCodeInputs({ codeInput, error, onDigitChange }: VerifyCodeInputsProps) {
  const locale = useLocale();
  const t = useTranslation("auth.verifyEmail");
  const number = new Intl.NumberFormat(locale, { numberingSystem: "latn" });

  return (
    <div className="grid gap-2">
      <span id={LABEL_ID} className="text-[0.9rem] font-semibold">
        {t.codeLabel}
      </span>
      <div role="group" dir="ltr" aria-labelledby={LABEL_ID} className="grid grid-cols-6 gap-2 sm:gap-3">
        {codeInput.digits.map((digit, index) => (
          <input
            key={index}
            ref={codeInput.refs[index]}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            pattern="[0-9]*"
            value={digit}
            onChange={(event) => {
              codeInput.changeDigit(index, event.target.value);
              onDigitChange();
            }}
            onKeyDown={(event) => codeInput.handleKeyDown(index, event)}
            onPaste={(event) => {
              codeInput.handlePaste(index, event);
              onDigitChange();
            }}
            // Select on focus so typing over a filled box replaces its digit.
            onFocus={(event) => event.currentTarget.select()}
            aria-label={formatMessage(t.digitLabel, { number: number.format(index + 1) })}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? ERROR_ID : undefined}
            className={cn(
              "tnum h-14 w-full rounded-xl border-[1.5px] border-kerb-line bg-canvas-white text-center font-heading text-[1.5rem] font-[850] text-night-ink transition-colors duration-150 [font-stretch:120%]",
              "focus-visible:border-awning-cobalt",
              "aria-invalid:border-error-brick aria-invalid:border-2",
            )}
          />
        ))}
      </div>
      {error && <AuthError id={ERROR_ID}>{error}</AuthError>}
    </div>
  );
}
