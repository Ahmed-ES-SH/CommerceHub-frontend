import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import type { ItemPlaces } from "@/app/lib/dashboard/landingPageForm";

/*
  The list changes of the builder, kept out of the reducer so each one is
  plain and easy to read. A change gives back the new list and the section
  that must be selected after it.
*/

export type ListChange = { sections: DraftSection[]; selectedId: string | null };

/** The index of a section, or -1 when the list no longer holds it. */
function indexOf(sections: DraftSection[], id: string | null): number {
  return id === null ? -1 : sections.findIndex((section) => section.id === id);
}

/**
  New sections go directly below the selected one, or last when nothing is
  selected, and are selected at once (build notes 19).
*/
export function addSection(
  sections: DraftSection[],
  section: DraftSection,
  selectedId: string | null,
): ListChange {
  const at = indexOf(sections, selectedId);
  const place = at === -1 ? sections.length : at + 1;
  return {
    sections: [...sections.slice(0, place), section, ...sections.slice(place)],
    selectedId: section.id,
  };
}

/** After a removal the next section is selected, or the previous one when the last went. */
export function removeSection(sections: DraftSection[], id: string): ListChange {
  const at = indexOf(sections, id);
  if (at === -1) return { sections, selectedId: null };
  const rest = sections.filter((section) => section.id !== id);
  const next = rest[Math.min(at, rest.length - 1)] ?? null;
  return { sections: rest, selectedId: next?.id ?? null };
}

/** Puts a removed section back where it stood, selected at once. */
export function insertSection(
  sections: DraftSection[],
  section: DraftSection,
  place: number,
): ListChange {
  const at = Math.min(Math.max(place, 0), sections.length);
  return {
    sections: [...sections.slice(0, at), section, ...sections.slice(at)],
    selectedId: section.id,
  };
}

/** Whether two lists hold the same sections in the same order with the same texts. */
export function sectionsEqual(a: DraftSection[], b: DraftSection[]): boolean {
  if (a.length !== b.length) return false;
  return a.every((section, index) => {
    const other = b[index];
    return (
      other !== undefined &&
      section.id === other.id &&
      section.type === other.type &&
      JSON.stringify(section.props) === JSON.stringify(other.props)
    );
  });
}

/** A section takes the place it was moved to; the rest keep their order. */
export function moveSection(sections: DraftSection[], id: string, place: number): DraftSection[] {
  const at = indexOf(sections, id);
  if (at === -1) return sections;
  const to = Math.min(Math.max(place, 0), sections.length - 1);
  if (to === at) return sections;
  const rest = sections.filter((section) => section.id !== id);
  return [...rest.slice(0, to), sections[at], ...rest.slice(to)];
}

/** The FAQ with its questions added, moved or removed as `places` says. */
export function arrangeQuestions(section: DraftSection, places: ItemPlaces): DraftSection {
  if (section.type !== "faq") return section;
  const items = places.map((was) =>
    was === null ? { question: "", answer: "" } : section.props.items[was],
  );
  return { ...section, props: { ...section.props, items } };
}

/** The words a seller knows the section by: its heading, or else its own text. */
export function sectionHeading(section: DraftSection): string | null {
  const props: Record<string, unknown> = section.props;
  for (const key of ["heading", "text", "body"]) {
    const value = props[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return null;
}
