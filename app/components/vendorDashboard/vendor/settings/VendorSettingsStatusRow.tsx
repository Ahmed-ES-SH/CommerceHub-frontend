"use client";

import LocalTime from "@/app/components/global/LocalTime";
import StatusBadge from "@/app/components/global/StatusBadge";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type VendorSettingsStatusRowProps = {
  /** The statuses that ask nothing of the seller. */
  status: "active" | "pending";
  approvedAt: string | null;
};

/* Where the store stands, in one quiet row, while the seller has nothing to do about it. */
export default function VendorSettingsStatusRow({ status, approvedAt }: VendorSettingsStatusRowProps) {
  const t = useTranslation("storeSettings.status");
  const locale = useLocale();

  return (
    <section
      aria-labelledby="settings-status-heading"
      className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-kerb-line bg-canvas-white px-6 py-3.5 max-sm:px-5"
    >
      <h2 id="settings-status-heading" className="text-[0.95rem] font-bold">
        {t.title}
      </h2>
      <StatusBadge kind="store" status={status} />
      <p className="m-0 text-sm text-dusk-ink">
        {t[status].body}
        {status === "active" && approvedAt && (
          <>
            {" "}
            {richMessage(t.active.approved, {
              date: <LocalTime iso={approvedAt} locale={locale} kind="date" />,
            })}
          </>
        )}
      </p>
    </section>
  );
}
