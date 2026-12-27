"use client";

import { CircleAlert } from "lucide-react";
import SaveBar from "@/app/components/global/form/SaveBar";
import type { StoreThemeFormState } from "@/app/hooks/dashboard/useStoreThemeForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The last bar (build notes 19): where the look stands against the saved one,
  and the buttons. A suspended store has none.
*/
export default function StoreThemeBar({ form }: { form: StoreThemeFormState }) {
  const t = useTranslation("storeTheme.bar");
  const { barState, busy, failure, discard } = form;

  return (
    <SaveBar
      state={barState}
      status={
        failure && (
          <span className="flex items-start gap-2 font-semibold text-error-brick">
            <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
            <span>{failure.message}</span>
          </span>
        )
      }
      saveLabel={t.save}
      discardLabel={t.discard}
      onDiscard={discard}
      busy={busy}
      busyLabel={t.saving}
      saveDisabled={barState !== "unsaved"}
    />
  );
}
