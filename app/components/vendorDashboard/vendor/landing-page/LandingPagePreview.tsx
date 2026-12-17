"use client";

import { useEffect, useState } from "react";
import PillButton from "@/app/components/global/PillButton";
import LandingPagePreviewFrame, {
  type PreviewScroll,
} from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePreviewFrame";
import LandingPagePreviewSections from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePreviewSections";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";
import { cn } from "@/app/lib/global/utils";

/** The width of each look (build notes 19): a laptop, and a small phone. */
const DESKTOP_WIDTH = 1280;
const MOBILE_WIDTH = 360;

/*
  The preview panel: the draft as shoppers will see it, on a desktop or a
  phone. It fills the rest of the builder's height from xl, and selecting a
  section in the list scrolls the frame to it.
*/
export default function LandingPagePreview({
  store,
  locale,
  pageData,
  sections,
  selectedId,
  scrollTo,
  onSelect,
}: {
  store: StoreCard;
  locale: Locale;
  pageData: StorePageData;
  sections: DraftSection[];
  selectedId: string | null;
  /** The section the frame must scroll to, set by the page's own changes. */
  scrollTo: PreviewScroll | null;
  onSelect: (id: string) => void;
}) {
  const t = useTranslation("landingPage.preview");
  const [mode, setMode] = useState<"desktop" | "mobile">("desktop");
  const [narrow, setNarrow] = useState(false);

  // Below 560px there is no room for the desktop look, so the phone's stands in.
  useEffect(() => {
    const media = window.matchMedia("(max-width: 559px)");
    const update = () => setNarrow(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const phone = narrow || mode === "mobile";

  return (
    <section
      aria-labelledby="landing-preview-title"
      className="flex h-full min-h-0 flex-col gap-3 rounded-2xl border border-kerb-line bg-canvas-white p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="landing-preview-title"
          className="font-heading text-xl font-extrabold text-night-ink"
        >
          {t.title}
        </h2>
        <div className="flex gap-2">
          <PillButton
            variant="line"
            aria-pressed={!phone}
            onClick={() => setMode("desktop")}
            className={cn(
              "h-9 pointer-coarse:h-11 max-sm:hidden",
              !phone && "bg-night-ink text-canvas-white",
            )}
          >
            {t.desktop}
          </PillButton>
          <PillButton
            variant="line"
            aria-pressed={phone}
            onClick={() => setMode("mobile")}
            className={cn("h-9 pointer-coarse:h-11", phone && "bg-night-ink text-canvas-white")}
          >
            {t.mobile}
          </PillButton>
        </div>
      </div>

      <div className="min-h-0 max-xl:h-[65dvh] max-xl:flex-none xl:flex-1">
        <LandingPagePreviewFrame
          width={phone ? MOBILE_WIDTH : DESKTOP_WIDTH}
          title={t.label}
          scrollTo={scrollTo}
        >
          <LandingPagePreviewSections
            store={store}
            locale={locale}
            pageData={pageData}
            sections={sections}
            selectedId={selectedId}
            onSelect={onSelect}
          />
        </LandingPagePreviewFrame>
      </div>
    </section>
  );
}
