"use client";

import { Check, CircleAlert } from "lucide-react";
import SaveBar from "@/app/components/global/form/SaveBar";
import type { VendorSettingsFormState } from "@/app/hooks/dashboard/useVendorSettingsForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The last bar of the page (build notes 8): buttons only while something
  differs from the saved store, and none on a read-only page. A store found
  suspended during a save gets the reason here, where the button just was.
*/
export default function VendorSettingsBar({
  state,
  readOnly,
}: {
  state: VendorSettingsFormState;
  readOnly: boolean;
}) {
  const t = useTranslation("storeSettings.bar");
  const { dirty, busy, failure, discard } = state;
  const failureLine = failure && (
    <span className="flex items-start gap-2 font-semibold text-error-brick">
      <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
      <span>{failure}</span>
    </span>
  );

  if (readOnly) {
    return failureLine ? (
      <p role="alert" className="rounded-2xl border-[1.5px] border-error-brick bg-canvas-white p-4 text-sm">
        {failureLine}
      </p>
    ) : null;
  }

  if (!dirty) {
    return (
      <p className="flex min-h-11 items-center gap-2 rounded-2xl border border-kerb-line bg-canvas-white px-5 py-3 text-sm text-dusk-ink">
        <Check className="size-4 flex-none" aria-hidden="true" focusable="false" />
        {t.saved}
      </p>
    );
  }

  return (
    <SaveBar
      status={failureLine ?? t.unsaved}
      saveLabel={t.save}
      discardLabel={t.discard}
      onDiscard={discard}
      busy={busy}
      busyLabel={t.saving}
    />
  );
}
