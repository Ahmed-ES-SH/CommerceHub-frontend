"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";
import { scrollToStreet } from "@/app/helpers/website/scrollToStreet";
import { useHomeSearch } from "@/app/hooks/website/useHomeSearch";

// "Try" chips under the search: each fills the search, runs it at once and
// brings the street into view, since on a phone it starts below the fold.
export default function HomeTryChips() {
  const t = useTranslation("home.hero");
  const { search } = useHomeSearch();

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 text-[0.92rem] text-awning-mist">
      {t.try}
      {Object.values(t.chips).map((chip) => (
        <button
          key={chip}
          type="button"
          onClick={() => {
            search(chip, { now: true });
            scrollToStreet();
          }}
          className="cursor-pointer rounded-full border border-canvas-white/30 bg-canvas-white/12 px-3 py-[3px] text-canvas-white transition-colors duration-150 hover:bg-canvas-white/22 pointer-coarse:min-h-11 pointer-coarse:px-4"
        >
          {chip}
        </button>
      ))}
    </div>
  );
}
