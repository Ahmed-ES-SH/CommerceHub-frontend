"use client";

import { CircleAlert, Clock, Pause } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeForScenario } from "@/app/helpers/dashboard/storeForScenario";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";

/*
  The banner of a store that is not open (build notes 04). It sits at the top
  of the content, above the title of the page, and it is on every page of the
  dashboard. The store comes from the server; only the state switch in the
  address replaces it, so every state can be reviewed. An open store has no
  banner.
*/
export default function VendorStoreBanner({ store }: { store: VendorStore }) {
  const scenario = useMockScenario();
  const locale = useLocale();
  const t = useTranslation("vendorFrame.banners");
  const shown = storeForScenario(store, scenario);
  const status = shown.status;

  if (status === "active") return null;

  const lookByStatus = {
    pending: {
      icon: Clock,
      outline: "border-night-ink",
      iconTone: "text-night-ink",
      title: t.pending.title,
    },
    rejected: {
      icon: CircleAlert,
      outline: "border-error-brick",
      iconTone: "text-error-brick",
      title: t.rejected.title,
    },
    suspended: {
      icon: Pause,
      outline: "border-error-brick",
      iconTone: "text-error-brick",
      title: t.suspended.title,
    },
  };
  const look = lookByStatus[status];
  const Icon = look.icon;

  return (
    <section
      className={cn(
        "flex flex-col gap-4 rounded-xl border-2 bg-canvas-white p-5 print:hidden",
        look.outline,
      )}
    >
      <div className="flex items-start gap-3">
        <Icon className={cn("mt-0.5 size-6 flex-none", look.iconTone)} aria-hidden="true" focusable="false" />
        <div className="flex flex-col gap-1">
          <p className="text-[1.05rem] font-bold text-night-ink">{look.title}</p>
          {status === "pending" ? (
            <p className="text-[0.95rem] leading-relaxed text-dusk-ink">{t.pending.text}</p>
          ) : (
            <p className="text-[0.95rem] leading-relaxed text-dusk-ink">
              {t.reasonLabel} <bdi>{shown.reason}</bdi>
              {status === "suspended" && ` ${t.suspended.text}`}
            </p>
          )}
        </div>
      </div>
      {status === "rejected" && (
        <PillLink href={routes.vendor.createStore(locale)} variant="accent" className="self-start">
          {t.rejected.action}
        </PillLink>
      )}
    </section>
  );
}
