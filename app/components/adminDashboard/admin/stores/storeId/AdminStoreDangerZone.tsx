"use client";

import PillButton from "@/app/components/global/PillButton";
import type { AdminStoreAction } from "@/app/helpers/dashboard/changeAdminStoreStatus";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";

/* The end-of-page action for an active store: suspending it, with its real effects spelled out. */
export default function AdminStoreDangerZone({
  store,
  onAsk,
}: {
  store: AdminStoreDetails;
  onAsk: (action: AdminStoreAction) => void;
}) {
  const t = useTranslation("adminStores.details.suspend");

  return (
    <section
      aria-labelledby="store-suspend-title"
      className="mt-2 flex flex-col gap-3 border-t border-kerb-line pt-4 text-night-ink sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="min-w-0">
        <h2 id="store-suspend-title" className="text-[1rem] leading-tight font-bold wrap-anywhere">
          {richMessage(t.title, { store: <bdi>{store.name}</bdi> })}
        </h2>
        <p className="mt-1 text-sm text-dusk-ink">{t.text}</p>
      </div>
      <PillButton
        onClick={() => onAsk("suspend")}
        className="min-h-11 shrink-0 border-error-brick bg-canvas-white text-error-brick hover:bg-error-brick hover:text-canvas-white max-sm:w-full"
      >
        {t.action}
      </PillButton>
    </section>
  );
}
