import Image from "next/image";
import type { ReactNode } from "react";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";

/* The store's own words and details. Alone in its row, it is simply "Store details". */
export default function AdminStoreSays({
  store,
  besideAsked,
}: {
  store: AdminStoreDetails;
  besideAsked: boolean;
}) {
  const t = useTranslation("adminStores.details.says");

  return (
    <AdminStorePanel
      id="store-says-title"
      title={besideAsked ? t.now : t.details}
      className={`border border-kerb-line bg-canvas-white ${besideAsked ? "lg:col-span-3" : "lg:col-span-6"}`}
    >
      <p
        dir="auto"
        className="flex-1 text-[1.25rem] leading-snug font-semibold whitespace-pre-line wrap-anywhere text-night-ink"
      >
        {store.description}
      </p>
      <dl className="divide-y divide-kerb-line border-t border-kerb-line">
        <DetailRow label={t.name}>
          <bdi>{store.name}</bdi>
        </DetailRow>
        <DetailRow label={t.address}>
          <bdi dir="ltr">/s/{store.slug}</bdi>
        </DetailRow>
        <DetailRow label={t.logo}>
          {store.logo ? (
            <Image
              src={store.logo.urls}
              alt={formatMessage(t.logoAlt, { store: isolate(store.name) })}
              width={160}
              height={40}
              unoptimized
              className="h-10 w-auto"
            />
          ) : (
            richMessage(t.noLogo, { initials: <bdi>{store.initials}</bdi> })
          )}
        </DetailRow>
        <DetailRow label={t.owner}>
          <bdi className="block">{store.owner.name}</bdi>
          <bdi dir="ltr" className="block font-normal text-dusk-ink">
            {store.owner.email}
          </bdi>
        </DetailRow>
      </dl>
    </AdminStorePanel>
  );
}

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5 last:pb-0">
      <dt className="flex-none text-[0.92rem] font-bold text-dusk-ink">{label}</dt>
      <dd className="min-w-0 text-end text-[0.95rem] font-semibold wrap-anywhere text-night-ink">{children}</dd>
    </div>
  );
}
