"use client";

import type { ReactNode } from "react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The title stands in every state. The counts are its children, because only a loaded page has them. */
export default function AdminCategoriesHeading({ children }: { children?: ReactNode }) {
  const t = useTranslation("categories");

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-display text-night-ink">{t.title}</h1>
        <p className="text-[0.98rem] text-dusk-ink">{t.subtitle}</p>
      </div>
      {children}
    </div>
  );
}
