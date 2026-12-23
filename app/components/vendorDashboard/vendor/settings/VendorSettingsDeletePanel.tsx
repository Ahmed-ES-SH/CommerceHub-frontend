"use client";

import PillButton from "@/app/components/global/PillButton";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { VendorStoreDeleteState } from "@/app/hooks/dashboard/useVendorStoreDelete";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  Delete store (build notes 8). A store with orders or money records and a
  demo account's store can't be deleted: the button is off and the line under
  the text says why.
  The line is announced, because the server can also refuse after the dialog.
*/
export default function VendorSettingsDeletePanel({
  deletion,
  storeName,
}: {
  deletion: VendorStoreDeleteState;
  storeName: string;
}) {
  const t = useTranslation("storeSettings.delete");
  const { hasHistory, isDemo, ask } = deletion;

  function refusal() {
    if (isDemo) return t.demo;
    return hasHistory ? richMessage(t.hasOrders, { store: <bdi>{storeName}</bdi> }) : null;
  }

  return (
    <section
      aria-labelledby="settings-delete-heading"
      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-[1.5px] border-error-brick bg-canvas-white p-6 max-sm:p-5"
    >
      <div className="flex min-w-60 flex-1 flex-col gap-1.5">
        <h2 id="settings-delete-heading" className="font-heading text-[1.3rem] leading-tight font-extrabold [font-stretch:120%]">
          {t.title}
        </h2>
        <p className="text-[0.95rem] text-dusk-ink">{t.body}</p>
        <p id="settings-delete-refusal" role="status" className="text-[0.95rem] font-semibold text-night-ink">
          {refusal()}
        </p>
      </div>
      <PillButton
        variant="line"
        disabled={isDemo || hasHistory}
        aria-describedby="settings-delete-refusal"
        onClick={ask}
        className="min-h-11 border-error-brick text-error-brick hover:bg-error-brick"
      >
        {t.button}
      </PillButton>
    </section>
  );
}
