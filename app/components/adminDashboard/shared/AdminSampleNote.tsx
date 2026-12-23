"use client";

import SampleDataNote from "@/app/components/global/SampleDataNote";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The sample data line of the admin dashboard (plan 06, D2 and D3). It covers
  a whole page, or one part of a page whose other parts are real.
*/
export default function AdminSampleNote({ covers = "page" }: { covers?: "page" | "part" }) {
  const t = useTranslation("adminFrame");

  return <SampleDataNote text={covers === "part" ? t.sampleDataPart : t.sampleData} />;
}
