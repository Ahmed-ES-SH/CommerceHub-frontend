"use client";

import type { ReactNode } from "react";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The title of the page, with "Export CSV" beside it once there is a list to export (build notes 21). */
export default function VendorSubscribersHeading({
  storeName,
  action,
}: {
  storeName: string;
  action?: ReactNode;
}) {
  const t = useTranslation("subscribers.heading");

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1.5">
        <h1 className="text-headline text-night-ink">{t.title}</h1>
        <p className="text-[0.98rem] text-dusk-ink">
          {richMessage(t.subtitle, { store: <bdi>{storeName}</bdi> })}
        </p>
      </div>
      {action}
    </div>
  );
}
