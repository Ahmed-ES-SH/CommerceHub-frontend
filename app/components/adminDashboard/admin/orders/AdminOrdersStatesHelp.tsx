"use client";

import { ChevronDown } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The short explanation of how the three independent order statuses fit together. */
export default function AdminOrdersStatesHelp() {
  const t = useTranslation("adminOrders.statesHelp");

  return (
    <details className="group border-t border-kerb-line pt-3 text-sm text-dusk-ink">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-night-ink">
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" focusable="false" />
        {t.summary}
      </summary>
      <p className="max-w-3xl pb-2 leading-relaxed">{t.body}</p>
    </details>
  );
}
