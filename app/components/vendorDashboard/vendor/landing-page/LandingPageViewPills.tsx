"use client";

import PillButton from "@/app/components/global/PillButton";
import type { LandingPageView } from "@/app/hooks/dashboard/useLandingPagePanes";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/* Below xl the builder shows one view at a time: the editor or the preview. */
export default function LandingPageViewPills({
  view,
  onChange,
}: {
  view: LandingPageView;
  onChange: (view: LandingPageView) => void;
}) {
  const t = useTranslation("landingPage.mobile");

  return (
    <div className="flex gap-2 xl:hidden">
      <PillButton
        variant="line"
        aria-pressed={view === "edit"}
        onClick={() => onChange("edit")}
        className={cn("min-h-11 flex-1", view === "edit" && "bg-night-ink text-canvas-white")}
      >
        {t.edit}
      </PillButton>
      <PillButton
        variant="line"
        aria-pressed={view === "preview"}
        onClick={() => onChange("preview")}
        className={cn("min-h-11 flex-1", view === "preview" && "bg-night-ink text-canvas-white")}
      >
        {t.preview}
      </PillButton>
    </div>
  );
}
