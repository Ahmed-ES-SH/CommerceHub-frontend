"use client";

import { useId, useState } from "react";
import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import PillButton from "@/app/components/global/PillButton";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormOptionsState } from "@/app/hooks/dashboard/useProductFormOptions";

const BUTTON_CLASS = "min-h-11 aria-pressed:bg-night-ink aria-pressed:text-canvas-white";

/*
  One version or several options (build notes 6, One version). Going back to
  one version removes every option, so it asks first.
*/
export default function ProductFormModeSwitch({ options }: { options: ProductFormOptionsState }) {
  const t = useTranslation("productForm.options");
  const closeLabel = useTranslation("common.unsaved.close");
  const locale = useLocale();
  const [asking, setAsking] = useState(false);
  const reasonId = useId();
  const several = options.mode === "several";
  const locked = several && !options.canUseOne;

  function chooseOne() {
    if (!several) return;
    if (options.hasValues) setAsking(true);
    else options.switchToOne();
  }

  function confirmOne() {
    setAsking(false);
    options.switchToOne();
  }

  return (
    <div className="flex flex-col gap-2">
      <div role="group" aria-label={t.mode} className="flex flex-wrap gap-2.5">
        <PillButton
          aria-pressed={!several}
          aria-describedby={locked ? reasonId : undefined}
          disabled={locked}
          onClick={chooseOne}
          className={BUTTON_CLASS}
        >
          {t.oneVersion}
        </PillButton>
        <PillButton
          aria-pressed={several}
          onClick={() => {
            if (!several) options.switchToSeveral();
          }}
          className={BUTTON_CLASS}
        >
          {t.several}
        </PillButton>
      </div>
      {locked && (
        <p id={reasonId} className="m-0 max-w-[36ch] text-[0.85rem] text-dusk-ink">
          {t.cannotSwitch}
        </p>
      )}
      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title={t.switch.title}
        description={formatPlural(t.switch.description, options.active.length, locale)}
        confirmLabel={t.switch.confirm}
        cancelLabel={t.switch.cancel}
        closeLabel={closeLabel}
        onConfirm={confirmOne}
      />
    </div>
  );
}
