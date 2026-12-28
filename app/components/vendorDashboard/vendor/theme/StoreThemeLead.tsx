"use client";

import { CircleAlert, Lock } from "lucide-react";
import { storeThemeSuspendedId, type StoreThemeFormState } from "@/app/hooks/dashboard/useStoreThemeForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The line above the form (build notes 19): who sees a new look, or why nothing
  can be changed. After a save that found the store suspended, its reason
  stands here and takes the focus, since the last bar and its button are gone.
*/
export default function StoreThemeLead({ form }: { form: StoreThemeFormState }) {
  const t = useTranslation("storeTheme");
  const { store, suspended, failure } = form;

  if (!suspended) {
    return (
      <p className="text-[0.95rem] text-dusk-ink">
        {store.status === "active" ? t.whoSees.active : t.whoSees.waiting}
      </p>
    );
  }

  if (failure) {
    return (
      <p
        id={storeThemeSuspendedId}
        role="alert"
        tabIndex={-1}
        className="flex items-start gap-2 rounded-2xl border-[1.5px] border-error-brick bg-canvas-white p-4 text-[0.95rem] font-semibold text-error-brick outline-none"
      >
        <CircleAlert className="mt-0.5 size-5 flex-none" aria-hidden="true" focusable="false" />
        <span>{failure.message}</span>
      </p>
    );
  }

  return (
    <p className="flex items-start gap-2.5 text-[0.95rem] font-semibold text-night-ink">
      <Lock className="mt-0.5 size-5 flex-none" aria-hidden="true" focusable="false" />
      <span>{t.readOnly}</span>
    </p>
  );
}
