import type { LandingPageFocus } from "@/app/lib/dashboard/landingPage";

/*
  The elements that take the focus after a change in the builder, by id, and
  the move that a focus request carries out. The rows and arrows come and go
  with the list, so an id is steadier than a reference kept from an old
  render.
*/

export const addSectionButtonId = "landing-add-section";

export const sectionRowId = (id: string) => `landing-row-${id}`;

export const sectionPanelId = (id: string) => `landing-panel-${id}`;

/** The form pane itself, which scrolls by itself from xl. */
export const sectionFormScrollId = "landing-form-scroll";

/** `field` is the path that landingPageProblems.ts names, such as "cta_href". */
export const sectionFieldId = (id: string, field: string) => `landing-field-${id}-${field}`;

/** The group around a section's list; it can take the focus when the list is empty. */
export const itemGroupId = (id: string, field: string) => sectionFieldId(id, `${field}.group`);

/** A button of one item in a section's list; `path` is the item's, such as "items.2". */
export const itemActionId = (id: string, path: string, action: "up" | "down" | "remove") =>
  sectionFieldId(id, `${path}.${action}`);

/** The panel's own "Remove section", where a kept section sends the focus back. */
export const removeSectionButtonId = "landing-remove-section";

export const barTitleId = "landing-bar-title";

export const publishButtonId = "landing-publish";

export const sectionMoveId = (id: string, direction: "up" | "down") =>
  `landing-move-${id}-${direction}`;

/** A disabled button cannot take the focus, and its twin still can. */
function enabledButton(id: string): HTMLButtonElement | null {
  const element = document.getElementById(id);
  return element instanceof HTMLButtonElement && !element.disabled ? element : null;
}

/** Sends the focus where the change left off. */
export function focusLandingPageTarget(target: LandingPageFocus): void {
  switch (target.kind) {
    case "add":
      document.getElementById(addSectionButtonId)?.focus();
      return;
    case "remove":
      document.getElementById(removeSectionButtonId)?.focus();
      return;
    case "bar":
      document.getElementById(barTitleId)?.focus();
      return;
    case "row":
      document.getElementById(sectionRowId(target.id))?.focus();
      return;
    case "panel": {
      // From xl the form has its own scroll; focusing must not move the page.
      const wide = window.matchMedia("(min-width: 1280px)").matches;
      if (wide) document.getElementById(sectionFormScrollId)?.scrollTo({ top: 0 });
      document
        .getElementById(sectionPanelId(target.id))
        ?.focus({ preventScroll: wide });
      return;
    }
    case "move": {
      const twin = target.direction === "up" ? "down" : "up";
      const wanted =
        enabledButton(sectionMoveId(target.id, target.direction)) ??
        enabledButton(sectionMoveId(target.id, twin));
      wanted?.focus();
    }
  }
}
