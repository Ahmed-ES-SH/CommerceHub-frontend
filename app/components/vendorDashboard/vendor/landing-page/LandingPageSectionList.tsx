"use client";

import PillButton from "@/app/components/global/PillButton";
import LandingPageAnnouncement from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageAnnouncement";
import LandingPageSectionRow from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionRow";
import { addSectionButtonId } from "@/app/helpers/dashboard/landingPageFocus";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useAnnouncement } from "@/app/hooks/dashboard/useAnnouncement";
import { useDragReorder } from "@/app/hooks/dashboard/useDragReorder";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { MAX_LANDING_SECTIONS, type DraftSection, type LandingPageFocus } from "@/app/lib/dashboard/landingPage";

/** A type of our own, so a section dropped on a photo tile is refused. */
const SECTION_DRAG_TYPE = "application/x-landing-section";

/*
  The section list (build notes 19): the page's sections in order, the two
  arrows and the grip that move them, and the way to add one. After a move a
  polite line tells a screen reader where the section landed.
*/
export default function LandingPageSectionList({
  sections,
  selectedId,
  isWrong,
  disabled,
  onSelect,
  onAdd,
  onMove,
  onRequestFocus,
}: {
  sections: DraftSection[];
  selectedId: string | null;
  /** Whether a section shows a problem now. */
  isWrong: (section: DraftSection) => boolean;
  /** A suspended store is read-only. */
  disabled: boolean;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onMove: (id: string, place: number) => void;
  onRequestFocus: (target: LandingPageFocus) => void;
}) {
  const t = useTranslation("landingPage.sections");
  const names = useTranslation("landingPage.types");
  const locale = useLocale();
  const { announcement, announce } = useAnnouncement();
  const full = sections.length >= MAX_LANDING_SECTIONS;

  const drag = useDragReorder<string>(SECTION_DRAG_TYPE, (id, place) => {
    onMove(id, place);
    onRequestFocus({ kind: "row", id });
  });

  function move(section: DraftSection, place: number, direction: "up" | "down") {
    onMove(section.id, place);
    onRequestFocus({ kind: "move", id: section.id, direction });
    announce(
      formatMessage(t.moved, {
        name: names[section.type].name,
        place: formatNumber(place + 1, locale),
        total: formatNumber(sections.length, locale),
      }),
    );
  }

  return (
    <section
      aria-labelledby="landing-sections-title"
      className="flex flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h2 id="landing-sections-title" className="text-headline text-night-ink">
          {t.title}
        </h2>
        <span className="tnum text-[0.9rem] text-dusk-ink">
          {formatPlural(t.count, sections.length, locale)}
        </span>
      </div>

      {sections.length === 0 ? (
        <div className="flex flex-col gap-1.5 py-2">
          <p className="m-0 font-bold text-night-ink">{t.emptyTitle}</p>
          <p className="m-0 text-[0.95rem] text-dusk-ink">{t.emptyBody}</p>
        </div>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {sections.map((section, index) => (
            <LandingPageSectionRow
              key={section.id}
              section={section}
              first={index === 0}
              last={index === sections.length - 1}
              selected={section.id === selectedId}
              wrong={isWrong(section)}
              disabled={disabled}
              drag={
                disabled
                  ? undefined
                  : {
                      handle: drag.handle(section.id),
                      dropZone: drag.dropZone(section.id, index),
                      dragged: drag.isDragged(section.id),
                      target: drag.isTarget(section.id),
                    }
              }
              onSelect={() => onSelect(section.id)}
              onMove={(direction) =>
                move(section, index + (direction === "up" ? -1 : 1), direction)
              }
            />
          ))}
        </ul>
      )}

      <div className="flex flex-col gap-2">
        <PillButton
          id={addSectionButtonId}
          variant="line"
          disabled={disabled || full}
          aria-describedby={full ? "landing-page-full-note" : undefined}
          onClick={onAdd}
          className="min-h-11 w-full"
        >
          {t.add}
        </PillButton>
        {full && (
          <p id="landing-page-full-note" className="m-0 text-[0.9rem] text-dusk-ink">
            {t.addFull}
          </p>
        )}
      </div>

      <LandingPageAnnouncement announcement={announcement} />
    </section>
  );
}
