"use client";

import { CircleX, Pause, type LucideIcon } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";

type ClosedStatus = "rejected" | "suspended";

type VendorSettingsStatusPanelProps = {
  status: ClosedStatus;
  /** The admin's own words. */
  reason: string | null;
};

const STATUS_ICON: Record<ClosedStatus, LucideIcon> = { rejected: CircleX, suspended: Pause };

/*
  A closed store and what the seller can do about it (build notes 8). It
  shows the reason in the admin's own words, which can be in either script; a
  rejected store gets the way to send it again.
*/
export default function VendorSettingsStatusPanel({ status, reason }: VendorSettingsStatusPanelProps) {
  const t = useTranslation("storeSettings.status");
  const locale = useLocale();
  const Icon = STATUS_ICON[status];

  return (
    <section
      aria-labelledby="settings-status-heading"
      className="focus-on-dark flex items-start gap-4 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-5"
    >
      <span className="grid size-12 flex-none place-items-center rounded-full bg-ink-raised text-marigold">
        <Icon className="size-7" aria-hidden="true" focusable="false" />
      </span>
      <div className="flex min-w-0 flex-col items-start gap-1.5">
        <h2 id="settings-status-heading" className="text-[0.9rem] font-semibold text-ink-haze">
          {t.title}
        </h2>
        <p className="text-tool-title">{t[status].label}</p>
        <p className="text-[0.95rem] text-ink-light">{t[status].body}</p>
        {reason && (
          <div className="pt-1 text-[0.95rem]">
            <p className="font-semibold text-ink-haze">{t.reasonLabel}</p>
            <p dir="auto" className="wrap-anywhere">{reason}</p>
          </div>
        )}
        {status === "rejected" && (
          <PillLink href={routes.vendor.createStore(locale)} variant="accent" className="mt-2">
            {t.rejected.resend}
          </PillLink>
        )}
      </div>
    </section>
  );
}
