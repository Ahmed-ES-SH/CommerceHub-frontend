"use client";

import { useRef, type CSSProperties, type FocusEvent, type ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

/** With fewer fronts the street fits the column, so nothing needs to walk. */
const FEWEST_TO_WALK = 4;

type HomeWalkStageProps = {
  count: number;
  labelledBy: string;
  /** The section's heading row. */
  head: ReactNode;
  /** The fronts: <li> elements carrying data-walk-index. */
  children: ReactNode;
};

/*
  The stage of the store walk. app/styles/scroll.css pins its panel under the
  header on wide screens and lets the page scroll slide the street sideways;
  elsewhere the street is a rail that swipes. While pinned, a front reached
  by keyboard is off to the side, so the page scrolls to the point of the walk
  that shows it.
*/
export default function HomeWalkStage({ count, labelledBy, head, children }: HomeWalkStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function showFocusedFront(event: FocusEvent<HTMLElement>) {
    const section = sectionRef.current;
    const panel = panelRef.current;
    const front = event.target.closest<HTMLElement>("[data-walk-index]");
    if (!section || !panel || !front || getComputedStyle(panel).position !== "sticky") return;

    const start = section.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(panel).top);
    const end = start + section.offsetHeight - panel.offsetHeight;
    const progress = Number(front.dataset.walkIndex) / Math.max(count - 1, 1);
    window.scrollTo({ top: start + (end - start) * progress, behavior: "instant" });
  }

  return (
    <section
      ref={sectionRef}
      id="stores"
      aria-labelledby={labelledBy}
      onFocus={showFocusedFront}
      style={{ "--walk-count": count } as CSSProperties}
      className={cn("walk pt-section", count >= FEWEST_TO_WALK && "walk-pin")}
    >
      <div ref={panelRef} className="walk-panel">
        <div className="site-wrap">
          {head}
          <div className="walk-view">
            <ul className="walk-track relative flex gap-5 pb-3 after:absolute after:inset-x-0 after:bottom-0 after:h-3 after:rounded-[3px] after:bg-night-ink max-md:gap-3.5">
              {children}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
