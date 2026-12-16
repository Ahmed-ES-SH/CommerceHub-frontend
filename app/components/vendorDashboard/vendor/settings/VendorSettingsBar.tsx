"use client";

import { CircleAlert } from "lucide-react";
import SaveBar from "@/app/components/global/form/SaveBar";
import type { VendorSettingsFormState } from "@/app/hooks/dashboard/useVendorSettingsForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The last bar of the page (build notes 8): where the form stands against the
  saved store, and the buttons. There is none on a read-only page. A store found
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
  const { barState, busy, failure, discard } = state;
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

  return (
    <SaveBar
      state={barState}
      // Typing the saved text back leaves nothing to save or discard, so the failure is over.
      status={barState === "unsaved" && failureLine}
      saveLabel={t.save}
      discardLabel={t.discard}
      onDiscard={discard}
      busy={busy}
      busyLabel={t.saving}
      saveDisabled={barState !== "unsaved"}
    />
  );
}
