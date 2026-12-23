"use client";

import SampleDataNote from "@/app/components/global/SampleDataNote";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The sample data line of the seller dashboard (plan 05, D4). The frame shows
  the seller's real store, so the page says that the rest isn't theirs.
*/
export default function VendorSampleNote() {
  const t = useTranslation("vendorFrame");

  return <SampleDataNote text={t.sampleData} />;
}
