"use client";

import { Check, CircleAlert } from "lucide-react";
import SaveBar from "@/app/components/global/form/SaveBar";
import { storeThemeBarId, type StoreThemeFormState } from "@/app/hooks/dashboard/useStoreThemeForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/*
  The last bar (build notes 19): buttons only while something differs from the
  saved look. A suspended store has none; when the server found it suspended
  during a save, the reason stands here, where the button just was. The
  wrapper takes the focus when the buttons go away.
*/
export default function StoreThemeBar({
  form,
  waiting,
}: {
  form: StoreThemeFormState;
  /** Shoppers can't see the store yet. */
  waiting: boolean;
}) {
  const t = useTranslation("storeTheme.bar");
  const { dirty, busy, failure, suspended, discard } = form;
  const whoSees = waiting ? t.waiting : t.active;

  if (suspended && !failure) return null;

  const failureLine = failure && (
    <span className="flex items-start gap-2 font-semibold text-error-brick">
      <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
      <span>{failure === "STORE_SUSPENDED" ? t.suspended : t.failed}</span>
    </span>
  );

  function content() {
    if (suspended) {
      return (
        <p role="alert" className="rounded-2xl border-[1.5px] border-error-brick bg-canvas-white p-4 text-sm">
          {failureLine}
        </p>
      );
    }
    if (!dirty) {
      return (
        <p className="flex min-h-11 items-center gap-2 rounded-2xl border border-kerb-line bg-canvas-white px-5 py-3 text-sm text-dusk-ink">
          <Check className="size-4 flex-none" aria-hidden="true" focusable="false" />
          <span>{waiting ? `${t.saved}. ${t.waiting}.` : t.saved}</span>
        </p>
      );
    }
    return (
      <SaveBar
        status={busy ? t.saving : (failureLine ?? whoSees)}
        saveLabel={t.save}
        discardLabel={t.discard}
        onDiscard={discard}
        busy={busy}
        busyLabel={t.saving}
      />
    );
  }

  return (
    <div
      id={storeThemeBarId}
      tabIndex={-1}
      className={cn("outline-none", dirty && !suspended && "sticky bottom-0 z-10")}
    >
      {content()}
    </div>
  );
}
