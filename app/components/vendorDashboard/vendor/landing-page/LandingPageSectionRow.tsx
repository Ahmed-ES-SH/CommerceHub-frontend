"use client";

import { ChevronDown, ChevronUp, CircleAlert, GripVertical } from "lucide-react";
import LandingPageRoundButton from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageRoundButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { sectionMoveId, sectionRowId } from "@/app/helpers/dashboard/landingPageFocus";
import { sectionHeading } from "@/app/helpers/dashboard/landingPageSections";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import { landingPageIcons } from "@/app/lib/dashboard/landingPageIcons";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";
import type { DragDropZone, DragHandle } from "@/app/hooks/dashboard/useDragReorder";

/** What the row needs to be dragged by its grip and to receive a drop. */
export type SectionRowDrag = {
  handle: DragHandle;
  dropZone: DragDropZone;
  dragged: boolean;
  target: boolean;
};

/*
  One row of the section list (build notes 19): its grip, its type and the
  section's own heading, then the two arrows. The main part is a real button
  that selects the section; the arrows do the same as dragging, so a screen
  reader never needs the grip. A section whose problems are shown has an
  outline and an icon.
*/
export default function LandingPageSectionRow({
  section,
  first,
  last,
  selected,
  wrong,
  disabled,
  drag,
  onSelect,
  onMove,
}: {
  section: DraftSection;
  first: boolean;
  last: boolean;
  selected: boolean;
  /** The section shows a problem in its form. */
  wrong: boolean;
  /** A suspended store is read-only. */
  disabled: boolean;
  drag?: SectionRowDrag;
  onSelect: () => void;
  onMove: (direction: "up" | "down") => void;
}) {
  const t = useTranslation("landingPage.sections");
  const names = useTranslation("landingPage.types");
  const Icon = landingPageIcons[section.type];
  const name = names[section.type].name;
  const heading = sectionHeading(section);

  return (
    <li
      {...drag?.dropZone}
      className={cn(
        "flex min-h-16 items-stretch rounded-xl border border-kerb-line bg-canvas-white",
        selected && "bg-awning-mist outline-2 outline-night-ink",
        wrong && "border-error-brick ring-1 ring-error-brick",
        drag?.dragged && "opacity-50",
        drag?.target && "border-2 border-dashed border-awning-cobalt",
      )}
    >
      {drag && (
        <span
          {...drag.handle}
          aria-hidden="true"
          title={formatMessage(t.drag, { name })}
          className="hidden cursor-grab items-center px-2 text-dusk-ink xl:flex"
        >
          <GripVertical className="size-4" aria-hidden="true" focusable="false" />
        </span>
      )}
      <button
        type="button"
        id={sectionRowId(section.id)}
        aria-current={selected ? "true" : undefined}
        onClick={onSelect}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-xl px-2 text-start"
      >
        <Icon className="size-5 shrink-0 text-night-ink" aria-hidden="true" focusable="false" />
        <span className="flex min-w-0 flex-col py-2">
          <span className="truncate text-[0.95rem] leading-tight font-bold">{name}</span>
          <span className="truncate text-[0.82rem] text-dusk-ink">
            {heading ? <bdi>{heading}</bdi> : t.notFilled}
          </span>
        </span>
        {wrong && (
          <span className="ms-auto shrink-0 text-error-brick">
            <CircleAlert className="size-5" aria-hidden="true" focusable="false" />
            <span className="sr-only">{t.hasError}</span>
          </span>
        )}
      </button>
      <span className="flex shrink-0 items-center gap-0.5 pe-1.5">
        <LandingPageRoundButton
          id={sectionMoveId(section.id, "up")}
          label={formatMessage(t.moveUp, { name })}
          icon={ChevronUp}
          disabled={disabled || first}
          onClick={() => onMove("up")}
        />
        <LandingPageRoundButton
          id={sectionMoveId(section.id, "down")}
          label={formatMessage(t.moveDown, { name })}
          icon={ChevronDown}
          disabled={disabled || last}
          onClick={() => onMove("down")}
        />
      </span>
    </li>
  );
}
