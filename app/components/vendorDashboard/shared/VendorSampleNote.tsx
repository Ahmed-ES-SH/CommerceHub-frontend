"use client";

import { Info } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The line at the top of a dashboard page that still shows sample data (plan 05,
  D4). The frame shows the seller's real store, so the page says that the rest
  isn't theirs. Whoever connects a page removes the line from that page.
*/
export default function VendorSampleNote() {
  const t = useTranslation("vendorFrame");

  return (
    <p className="flex items-start gap-2.5 text-[0.95rem] font-semibold text-night-ink print:hidden">
      <Info className="mt-0.5 size-5 flex-none" aria-hidden="true" focusable="false" />
      <span>{t.sampleData}</span>
    </p>
  );
}
