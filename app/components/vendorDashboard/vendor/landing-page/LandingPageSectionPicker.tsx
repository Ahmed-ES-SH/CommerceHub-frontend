"use client";

import DialogShell from "@/app/components/global/DialogShell";
import PillButton from "@/app/components/global/PillButton";
import LandingPageSectionSketch from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionSketch";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { LANDING_SECTION_TYPES } from "@/app/lib/dashboard/landingPage";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  The section picker (build notes 19): every type with a small drawing, its
  name, one line and its own "Add", so a seller hears "Add Hero" and not
  eight buttons called "Add".
*/
export default function LandingPageSectionPicker({
  open,
  onOpenChange,
  onAdd,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (type: StoreSectionType) => void;
}) {
  const t = useTranslation("landingPage");

  return (
    <DialogShell
      mode="choices"
      size="wide"
      open={open}
      onOpenChange={onOpenChange}
      title={t.picker.title}
      cancelLabel={t.picker.cancel}
      closeLabel={t.picker.close}
    >
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
        {LANDING_SECTION_TYPES.map((type) => (
          <li
            key={type}
            className="flex min-w-0 flex-col gap-2.5 rounded-xl border border-kerb-line p-4"
          >
            <LandingPageSectionSketch type={type} />
            <span className="font-bold text-night-ink">{t.types[type].name}</span>
            <p className="m-0 text-[0.9rem] text-dusk-ink">{t.types[type].line}</p>
            <PillButton
              variant="line"
              aria-label={formatMessage(t.picker.addName, { name: t.types[type].name })}
              onClick={() => onAdd(type)}
              className="mt-auto min-h-11 self-start"
            >
              {t.picker.add}
            </PillButton>
          </li>
        ))}
      </ul>
    </DialogShell>
  );
}
