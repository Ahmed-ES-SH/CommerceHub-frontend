"use client";

import { CircleAlert } from "lucide-react";
import SaveBar from "@/app/components/global/form/SaveBar";
import { storeThemeSuspendedId, type StoreThemeFormState } from "@/app/hooks/dashboard/useStoreThemeForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The last bar (build notes 19): where the look stands against the saved one,
  and the buttons. A suspended store has none; when the server found it
  suspended during a save, the reason stands here, where the button just was.
*/
export default function StoreThemeBar({ form }: { form: StoreThemeFormState }) {
  const t = useTranslation("storeTheme.bar");
  const { barState, busy, failure, suspended, discard } = form;

  const failureLine = failure && (
    <span className="flex items-start gap-2 font-semibold text-error-brick">
      <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
      <span>{failure === "STORE_SUSPENDED" ? t.suspended : t.failed}</span>
    </span>
  );

  if (suspended) {
    return failureLine ? (
      <p
        id={storeThemeSuspendedId}
        role="alert"
        tabIndex={-1}
        className="rounded-2xl border-[1.5px] border-error-brick bg-canvas-white p-4 text-sm outline-none"
      >
        {failureLine}
      </p>
    ) : null;
  }

  return (
    <SaveBar
      state={barState}
      status={failureLine}
      saveLabel={t.save}
      discardLabel={t.discard}
      onDiscard={discard}
      busy={busy}
      busyLabel={t.saving}
      saveDisabled={barState !== "unsaved"}
    />
  );
}
