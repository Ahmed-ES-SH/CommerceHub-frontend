"use client";

import { CircleCheck, CircleX, Clock, Pause, type LucideIcon } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import PillLink from "@/app/components/global/PillLink";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorStoreSettings } from "@/app/lib/dashboard/vendorTypes";
import { routes } from "@/app/lib/global/routes";

const STATUS_ICON: Record<VendorStoreSettings["status"], LucideIcon> = {
  active: CircleCheck,
  pending: Clock,
  rejected: CircleX,
  suspended: Pause,
};

/*
  Where the store stands and what that means for shoppers (build notes 8).
  A closed store shows the reason in the admin's own words, which can be in
  either script; a rejected one gets the way to send it again.
*/
export default function VendorSettingsStatusPanel({ settings }: { settings: VendorStoreSettings }) {
  const t = useTranslation("storeSettings.status");
  const locale = useLocale();
  const { status, reason, approved_at: approvedAt } = settings;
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
        <p className="text-headline">{t[status].label}</p>
        <p className="text-[0.95rem] text-ink-light">{t[status].body}</p>
        {status === "active" && approvedAt && (
          <p className="text-[0.86rem] text-ink-haze">
            {richMessage(t.active.approved, {
              date: <LocalTime iso={approvedAt} locale={locale} kind="date" />,
            })}
          </p>
        )}
        {reason && (
          <div className="pt-1 text-[0.95rem]">
            <p className="font-semibold text-ink-haze">{t.reasonLabel}</p>
            <p dir="auto">{reason}</p>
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
