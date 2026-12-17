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
  The draft of the landing page builder: the sections, the one being
  edited, and the changes a seller makes to them. The list changes live in
  app/helpers/dashboard/landingPageSections.ts, so the rules of adding,
  removing and moving are readable on their own. It also remembers which
  fields the seller has left (landingPageTouched.ts), because selecting or
  adding a section is what leaves the one before it.
*/

type DraftState = {
  sections: DraftSection[];
  selectedId: string | null;
  touched: TouchedFields;
};

type DraftAction =
  | { type: "select"; id: string }
  | { type: "selectFirst" }
  | { type: "add"; section: DraftSection }
  | { type: "insert"; section: DraftSection; place: number }
  | { type: "remove"; id: string }
  | { type: "reset"; sections: DraftSection[] }
  | { type: "move"; id: string; place: number }
  | { type: "leaveField"; id: string; field: string }
  | { type: "leaveSection"; id: string }
  | { type: "updateProps"; id: string; props: DraftSection["props"] }
  | { type: "arrangeQuestions"; id: string; places: ItemPlaces };

function reducer(state: DraftState, action: DraftAction): DraftState {
  switch (action.type) {
    case "select":
      if (state.selectedId === action.id) return state;
      return {
        ...state,
        selectedId: action.id,
        touched: touchSection(state.touched, state.selectedId),
      };
    case "selectFirst":
      if (state.selectedId !== null || state.sections.length === 0) return state;
      return { ...state, selectedId: state.sections[0].id };
    case "add":
      return {
        ...addSection(state.sections, action.section, state.selectedId),
        touched: touchSection(state.touched, state.selectedId),
      };
    case "insert":
      return { ...state, ...insertSection(state.sections, action.section, action.place) };
    case "remove":
      return { ...state, ...removeSection(state.sections, action.id) };
    case "reset":
      // A discarded draft is the published page: nothing is left or wrong.
      return {
        sections: action.sections,
        selectedId: action.sections[0]?.id ?? null,
        touched: {},
      };
    case "move":
      return { ...state, sections: moveSection(state.sections, action.id, action.place) };
    case "leaveField":
      return { ...state, touched: touchField(state.touched, action.id, action.field) };
    case "leaveSection":
      return { ...state, touched: touchSection(state.touched, action.id) };
    case "updateProps":
      return {
        ...state,
        sections: state.sections.map((section) =>
          section.id === action.id ? ({ ...section, props: action.props } as DraftSection) : section,
        ),
      };
    case "arrangeQuestions":
      return {
        ...state,
        sections: state.sections.map((section) =>
          section.id === action.id ? arrangeQuestions(section, action.places) : section,
        ),
        touched: arrangeTouchedQuestions(state.touched, action.id, action.places),
      };
  }
}

export function useLandingPageDraft(initialSections: DraftSection[]) {
  const [state, dispatch] = useReducer(reducer, initialSections, (sections) => ({
    sections,
    selectedId: null,
    touched: touchedAtStart(sections),
  }));

  /** A new section below the selected one, or null when the page is full. */
  function add(type: StoreSectionType): string | null {
    if (state.sections.length >= MAX_LANDING_SECTIONS) return null;
    const section = newSection(type);
    dispatch({ type: "add", section });
    return section.id;
  }

  /** Removes a section and gives the id of the one selected after it, if any. */
  function remove(id: string): string | null {
    const change = removeSection(state.sections, id);
    dispatch({ type: "remove", id });
    return change.selectedId;
  }

  /** Puts a removed section back where it stood; answers its id. */
  function insert(section: DraftSection, place: number): string {
    dispatch({ type: "insert", section, place });
    return section.id;
  }

  /** Makes the published sections the draft again, selecting the first. */
  function reset(sections: DraftSection[]): void {
    dispatch({ type: "reset", sections });
  }

  return {
    sections: state.sections,
    selectedId: state.selectedId,
    add,
    remove,
    insert,
    reset,
    move: (id: string, place: number) => dispatch({ type: "move", id, place }),
    selectFirst: () => dispatch({ type: "selectFirst" }),
    select: (id: string) => dispatch({ type: "select", id }),
    /** The problems a section shows now: those in the places the seller has left. */
    problemsShown: (section: DraftSection) => shownProblems(section, state.touched),
    leaveField: (id: string, field: string) => dispatch({ type: "leaveField", id, field }),
    leaveSection: (id: string) => dispatch({ type: "leaveSection", id }),
    updateProps: (id: string, props: DraftSection["props"]) =>
      dispatch({ type: "updateProps", id, props }),
    /** Adds, moves or removes questions of an FAQ, and their "left" marks with them. */
    arrangeQuestions: (id: string, places: ItemPlaces) =>
      dispatch({ type: "arrangeQuestions", id, places }),
  };
}
