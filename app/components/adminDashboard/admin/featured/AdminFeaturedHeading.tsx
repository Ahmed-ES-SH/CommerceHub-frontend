"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The title stands in every state of the page. */
export default function AdminFeaturedHeading() {
  const t = useTranslation("featured");

  return (
    <div className="flex flex-col gap-1.5">
      <h1 className="text-display text-night-ink">{t.title}</h1>
      <p className="text-[0.98rem] text-dusk-ink">{t.subtitle}</p>
    </div>
  );
}
