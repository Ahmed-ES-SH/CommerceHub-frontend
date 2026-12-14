"use client";

import FieldError from "@/app/components/global/form/FieldError";
import { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import StoreColorSwatches from "@/app/components/global/StoreColorSwatches";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";
import { cn } from "@/app/lib/global/utils";

/*
  The color of the store (build notes 08). The seven swatches are the ones
  the studio offers; the seller may type any other code. The text color and
  the tint are worked out from it, never chosen by hand.
*/
export default function CreateStoreColorField({ form }: { form: CreateStoreFormState }) {
  const t = useTranslation("createStore");
  const { color, colorRef, errors, changeColor } = form;

  return (
    <div className="flex flex-col gap-3">
      <StoreColorSwatches
        color={color}
        onChange={changeColor}
        legend={t.fields.color}
        labels={t.swatches}
        idPrefix="create-color"
      />
      <div className="flex flex-col items-start gap-1.5">
        <input
          id="create-store-color"
          ref={colorRef}
          type="text"
          dir="ltr"
          autoComplete="off"
          spellCheck={false}
          value={color}
          onChange={(event) => changeColor(event.target.value)}
          className={cn(FIELD_CONTROL_CLASS, "tnum h-12 w-32")}
        />
        <label htmlFor="create-store-color" className="text-[0.85rem] text-dusk-ink">
          {t.fields.ownColor}
        </label>
      </div>
      {errors.color && <FieldError>{errors.color}</FieldError>}
      <p className="m-0 text-[0.85rem] text-dusk-ink">{t.fields.colorNote}</p>
    </div>
  );
}
