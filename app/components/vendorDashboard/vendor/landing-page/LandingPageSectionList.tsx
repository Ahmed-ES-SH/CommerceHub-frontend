"use client";

import PillButton from "@/app/components/global/PillButton";
import LandingPageAnnouncement from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageAnnouncement";
import LandingPageSectionRow from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionRow";
import LandingPageUndoStrip from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageUndoStrip";
import { addSectionButtonId } from "@/app/helpers/dashboard/landingPageFocus";
import { sectionImageKey, shownPhoto } from "@/app/helpers/dashboard/landingPagePhoto";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { Announcement } from "@/app/hooks/dashboard/useAnnouncement";
import { useDragReorder } from "@/app/hooks/dashboard/useDragReorder";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import { MAX_LANDING_SECTIONS, type DraftSection, type LandingPageFocus } from "@/app/lib/dashboard/landingPage";

/** A type of our own, so a section dropped on a photo tile is refused. */
const SECTION_DRAG_TYPE = "application/x-landing-section";

/*
  The section list (build notes 19): the page's sections in order, the two
  arrows and the grip that move them, and the way to add one. The rows scroll
  from xl while "Add a section" stays at the foot. After a move a polite line
  tells a screen reader where the section landed.
*/
export default function LandingPageSectionList({
  sections,
  selectedId,
  isWrong,
  disabled,
  photos,
  heroPhoto,
  removedName,
  announcement,
  onAnnounce,
  onSelect,
  onAdd,
  onMove,
  onUndoRemove,
  onDismissRemove,
  onRequestFocus,
}: {
  sections: DraftSection[];
  selectedId: string | null;
  /** Whether a section shows a problem now. */
  isWrong: (section: DraftSection) => boolean;
  /** The page is read-only. */
  disabled: boolean;
  /** The store's product photos and its own photo, if it has one, for the row thumbnails. */
  photos: ImageResource[];
  heroPhoto: ImageResource | null;
  /** The name of the section that was just removed, while Undo is possible. */
  removedName: string | null;
  announcement: Announcement | null;
  onAnnounce: (text: string) => void;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onMove: (id: string, place: number) => void;
  onUndoRemove: () => void;
  onDismissRemove: () => void;
  onRequestFocus: (target: LandingPageFocus) => void;
}) {
  const t = useTranslation("landingPage.sections");
  const names = useTranslation("landingPage.types");
  const locale = useLocale();
  const full = sections.length >= MAX_LANDING_SECTIONS;

  const drag = useDragReorder<string>(SECTION_DRAG_TYPE, (id, place) => {
    onMove(id, place);
    onRequestFocus({ kind: "row", id });
  });

  function move(section: DraftSection, place: number, direction: "up" | "down") {
    onMove(section.id, place);
    onRequestFocus({ kind: "move", id: section.id, direction });
    onAnnounce(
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
      className="flex h-full min-h-0 flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-4"
    >
      {removedName && (
        <LandingPageUndoStrip
          name={removedName}
          onUndo={onUndoRemove}
          onDismiss={onDismissRemove}
        />
      )}

      <div className="flex items-baseline gap-2">
        <h2
          id="landing-sections-title"
          className="font-heading text-xl font-extrabold text-night-ink"
        >
          {t.title}
        </h2>
        <span className="tnum text-sm text-dusk-ink">
          {formatPlural(t.count, sections.length, locale)}
        </span>
      </div>

      <div className="relative -m-1 min-h-0 p-1 xl:flex-1 xl:overflow-y-auto xl:overscroll-contain">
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
                photo={shownPhoto(
                  section.type,
                  sectionImageKey(section),
                  photos,
                  heroPhoto,
                )}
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
      </div>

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
