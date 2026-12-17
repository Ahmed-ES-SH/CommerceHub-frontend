"use client";

import type { ChangeEvent } from "react";
import PillButton from "@/app/components/global/PillButton";
import TextField from "@/app/components/global/form/TextField";
import { couponFieldIds, focusCouponField } from "@/app/helpers/dashboard/couponFormFocus";
import { cleanCouponCode, suggestCouponCode } from "@/app/helpers/dashboard/couponFormInput";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/**
  Cleans the code in the field itself, so the caret stays where the seller
  types instead of jumping to the end.
*/
function cleanInPlace(input: HTMLInputElement): string {
  const code = cleanCouponCode(input.value);
  if (code !== input.value) {
    const caret = cleanCouponCode(input.value.slice(0, input.selectionStart ?? undefined)).length;
    input.value = code;
    input.setSelectionRange(caret, caret);
  }
  return code;
}

/* The code of a new coupon: capitals while typing, no spaces, and a suggestion (build notes 20). */
export default function CouponFormCodeField({ form }: { form: CouponFormState }) {
  const t = useTranslation("couponForm.discount");

  return (
    <TextField
      id={couponFieldIds.code}
      label={t.code}
      hint={t.codeHint}
      error={form.errorOf("code")}
      labelAction={
        form.readOnly ? undefined : (
          <PillButton
            variant="lineSmall"
            className="min-h-9 px-3 pointer-coarse:min-h-11"
            onClick={() => {
              form.change("code", suggestCouponCode(form.storeSlug, form.rules));
              focusCouponField(couponFieldIds.code);
            }}
          >
            {t.suggest}
          </PillButton>
        )
      }
      type="text"
      dir="ltr"
      autoComplete="off"
      autoCapitalize="characters"
      autoCorrect="off"
      spellCheck={false}
      required
      value={form.values.code}
      onChange={(event: ChangeEvent<HTMLInputElement>) =>
        form.change("code", cleanInPlace(event.currentTarget))
      }
      onBlur={() => form.leave("code")}
      className="font-semibold"
    />
  );
}
