"use client";

import { useReducer } from "react";
import { newSection } from "@/app/helpers/dashboard/emptySection";
import {
  addSection,
  arrangeQuestions,
  insertSection,
  moveSection,
  removeSection,
} from "@/app/helpers/dashboard/landingPageSections";
import {
  arrangeTouchedQuestions,
  shownProblems,
  touchedAtStart,
  touchField,
  touchSection,
  type TouchedFields,
} from "@/app/helpers/dashboard/landingPageTouched";
import { MAX_LANDING_SECTIONS, type DraftSection } from "@/app/lib/dashboard/landingPage";
import type { ItemPlaces } from "@/app/lib/dashboard/landingPageForm";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  The builder's work on the draft: the section being edited, and the changes a
  seller makes to the list. The sections themselves live outside React, where
  they are saved (useLandingPageSync), and each change is handed there. The
  list changes live in app/helpers/dashboard/landingPageSections.ts, so the
  rules of adding, removing and moving are readable on their own. It also
  remembers which fields the seller has left (landingPageTouched.ts), because
  selecting or adding a section is what leaves the one before it.
*/

type DraftState = {
  selectedId: string | null;
  touched: TouchedFields;
};

type DraftAction =
  | { type: "select"; id: string }
  | { type: "selectFirst"; id: string | undefined }
  | { type: "add"; id: string }
  | { type: "show"; selectedId: string | null }
  | { type: "reset"; selectedId: string | null }
  | { type: "leaveField"; id: string; field: string }
  | { type: "leaveSection"; id: string }
  | { type: "arrangeQuestions"; id: string; places: ItemPlaces };

function reducer(state: DraftState, action: DraftAction): DraftState {
  switch (action.type) {
    case "select":
      if (state.selectedId === action.id) return state;
      return { selectedId: action.id, touched: touchSection(state.touched, state.selectedId) };
    case "selectFirst":
      if (state.selectedId !== null || action.id === undefined) return state;
      return { ...state, selectedId: action.id };
    case "add":
      return { selectedId: action.id, touched: touchSection(state.touched, state.selectedId) };
    case "show":
      return { ...state, selectedId: action.selectedId };
    case "reset":
      // A discarded draft is the published page: nothing is left or wrong.
      return { selectedId: action.selectedId, touched: {} };
    case "leaveField":
      return { ...state, touched: touchField(state.touched, action.id, action.field) };
    case "leaveSection":
      return { ...state, touched: touchSection(state.touched, action.id) };
    case "arrangeQuestions":
      return { ...state, touched: arrangeTouchedQuestions(state.touched, action.id, action.places) };
  }
}

export function useLandingPageDraft(
  sections: DraftSection[],
  change: (update: (current: DraftSection[]) => DraftSection[]) => void,
) {
  const [state, dispatch] = useReducer(reducer, sections, (atStart) => ({
    selectedId: null,
    touched: touchedAtStart(atStart),
  }));

  const changeOne = (id: string, update: (section: DraftSection) => DraftSection) =>
    change((current) => current.map((section) => (section.id === id ? update(section) : section)));

  /** A new section below the selected one, or null when the page is full. */
  function add(type: StoreSectionType): string | null {
    if (sections.length >= MAX_LANDING_SECTIONS) return null;
    const section = newSection(type);
    change((current) => addSection(current, section, state.selectedId).sections);
    dispatch({ type: "add", id: section.id });
    return section.id;
  }

  /** Removes a section and gives the id of the one selected after it, if any. */
  function remove(id: string): string | null {
    const { selectedId } = removeSection(sections, id);
    change((current) => removeSection(current, id).sections);
    dispatch({ type: "show", selectedId });
    return selectedId;
  }

  /** Puts a removed section back where it stood; answers its id. */
  function insert(section: DraftSection, place: number): string {
    change((current) => insertSection(current, section, place).sections);
    dispatch({ type: "show", selectedId: section.id });
    return section.id;
  }

  /** Makes the published sections the draft again, selecting the first. */
  function reset(published: DraftSection[]): void {
    change(() => published);
    dispatch({ type: "reset", selectedId: published[0]?.id ?? null });
  }

  return {
    selectedId: state.selectedId,
    add,
    remove,
    insert,
    reset,
    move: (id: string, place: number) => change((current) => moveSection(current, id, place)),
    selectFirst: () => dispatch({ type: "selectFirst", id: sections[0]?.id }),
    select: (id: string) => dispatch({ type: "select", id }),
    /** The problems a section shows now: those in the places the seller has left. */
    problemsShown: (section: DraftSection) => shownProblems(section, state.touched),
    leaveField: (id: string, field: string) => dispatch({ type: "leaveField", id, field }),
    leaveSection: (id: string) => dispatch({ type: "leaveSection", id }),
    updateProps: (id: string, props: DraftSection["props"]) =>
      changeOne(id, (section) => ({ ...section, props }) as DraftSection),
    /** Adds, moves or removes questions of an FAQ, and their "left" marks with them. */
    arrangeQuestions: (id: string, places: ItemPlaces) => {
      changeOne(id, (section) => arrangeQuestions(section, places));
      dispatch({ type: "arrangeQuestions", id, places });
    },
  };
}
