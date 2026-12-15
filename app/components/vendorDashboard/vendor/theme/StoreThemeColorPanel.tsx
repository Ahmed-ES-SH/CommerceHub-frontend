"use client";

import FieldWrapper, { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import StoreColorSwatches from "@/app/components/global/StoreColorSwatches";
import { isColorDarkened } from "@/app/helpers/dashboard/storeLook";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type { StoreThemeFormState } from "@/app/hooks/dashboard/useStoreThemeForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeThemePanelClass, storeThemeTitleClass } from "@/app/lib/dashboard/storeThemeStyles";
import { cn } from "@/app/lib/global/utils";

const EXAMPLE_CODE = "#C8461E";
const darkerNoteId = "theme-color-darker";

/*
  The store's color (build notes 19): the seven circles, the browser's own
  picker, and the code. All three set the same color, so a typed code that
  matches a circle selects it.
*/
export default function StoreThemeColorPanel({ form }: { form: StoreThemeFormState }) {
  const t = useTranslation("storeTheme.color");
  const swatches = useTranslation("createStore.swatches");
  const { look, colorText, colorRef, colorValid, colorWrong } = form;
  const darkened = isColorDarkened(look.color);

  return (
    <div className={storeThemePanelClass}>
      <StoreColorSwatches
        // No circle while the code is wrong, so pressing any of them sets its color.
        color={colorValid ? look.color : ""}
        onChange={form.pickColor}
        legend={<h2 className={storeThemeTitleClass}>{t.title}</h2>}
        labels={swatches}
        idPrefix="theme-color"
      />
      <div>
        <FieldWrapper
          id="theme-color-code"
          label={t.own}
          error={colorWrong && formatMessage(t.invalid, { code: isolate(EXAMPLE_CODE) })}
          hint={t.hint}
          describedBy={darkened ? darkerNoteId : undefined}
        >
          {(controlProps) => (
            <div className="col-span-2 flex gap-3">
              <input
                type="color"
                aria-label={t.picker}
                value={look.color}
                onChange={(event) => form.pickColor(event.target.value)}
                className="h-12 w-14 flex-none cursor-pointer rounded-[10px] border-[1.5px] border-dusk-ink bg-canvas-white p-1 disabled:cursor-not-allowed"
              />
              <input
                {...controlProps}
                ref={colorRef}
                type="text"
                dir="ltr"
                autoComplete="off"
                spellCheck={false}
                value={colorText}
                onChange={(event) => form.typeColor(event.target.value)}
                onBlur={form.checkColor}
                className={cn(FIELD_CONTROL_CLASS, "tnum h-12 min-w-0 flex-1")}
              />
            </div>
          )}
        </FieldWrapper>
        {/* Always on the page, so a screen reader hears the note when it arrives. */}
        <div role="status">
          {darkened && (
            <p id={darkerNoteId} className="m-0 mt-2 text-[0.9rem] font-semibold text-night-ink">
              {t.darker}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
