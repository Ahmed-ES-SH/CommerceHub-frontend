"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { splitParagraphs } from "@/app/helpers/global/splitParagraphs";
import type { FaqSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

type StoreFaqListProps = {
  /** The section's id, so each answer's id stays unique on the page. */
  sectionId: string;
  items: FaqSectionProps["items"];
};

/*
  The questions panel (build notes 16): each row is one button, so the
  whole row takes a click, Enter or Space, and it carries aria-expanded
  and aria-controls for screen readers. Several answers stay open at once,
  and the first is open on load. The plus becomes a minus while its answer
  shows. Answers are seller text, one paragraph per line break.
  The panel's rounded corners clip its rows, so the focus ring is drawn
  inside the row instead of outside it; the ring itself is the platform
  one from globals.css.
*/
export default function StoreFaqList({ sectionId, items }: StoreFaqListProps) {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set([0]));

  function toggle(index: number) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <div className="divide-y divide-kerb-line overflow-hidden rounded-xl border border-kerb-line bg-canvas-white">
      {items.map((item, index) => {
        const isOpen = openItems.has(index);
        const buttonId = `${sectionId}-question-${index}`;
        const answerId = `${sectionId}-answer-${index}`;
        const paragraphs = splitParagraphs(item.answer);

        return (
          <div key={buttonId}>
            <button
              type="button"
              id={buttonId}
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => toggle(index)}
              className="flex min-h-[72px] w-full items-center justify-between gap-4 px-6 py-4 text-start focus-visible:-outline-offset-4 max-sm:px-5"
            >
              <span className="min-w-0 text-[1.12rem] font-bold text-night-ink wrap-anywhere">
                <bdi>{item.question}</bdi>
              </span>
              {isOpen ? (
                <Minus aria-hidden="true" className="size-5 shrink-0 text-night-ink" />
              ) : (
                <Plus aria-hidden="true" className="size-5 shrink-0 text-night-ink" />
              )}
            </button>
            <div
              id={answerId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="space-y-3 px-6 pb-5 text-dusk-ink max-sm:px-5"
            >
              {paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex} className="wrap-anywhere">
                  <bdi>{paragraph}</bdi>
                </p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
