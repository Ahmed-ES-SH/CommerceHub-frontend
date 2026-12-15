import { landingPageProblems, type LandingPageProblem } from "@/app/helpers/dashboard/landingPageProblems";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import type { ItemPlaces } from "@/app/lib/dashboard/landingPageForm";

/*
  Which fields the seller has left, by section id (build notes 19): a problem
  stays quiet while its field is being filled in for the first time, and
  shows once the seller leaves the field or the whole section ("all").
*/
export type TouchedFields = Readonly<Record<string, readonly string[] | "all">>;

/** A section that opens with a problem shows it at once: it isn't being typed. */
export function touchedAtStart(sections: DraftSection[]): TouchedFields {
  return Object.fromEntries(
    sections
      .filter((section) => landingPageProblems(section).length > 0)
      .map((section) => [section.id, "all"]),
  );
}

export function touchField(touched: TouchedFields, id: string, field: string): TouchedFields {
  const fields = touched[id] ?? [];
  if (fields === "all" || fields.includes(field)) return touched;
  return { ...touched, [id]: [...fields, field] };
}

export function touchSection(touched: TouchedFields, id: string | null): TouchedFields {
  return id === null ? touched : { ...touched, [id]: "all" };
}

/**
  The marks of an FAQ's questions go where the questions go, because a mark
  names its question by place. A new question has no marks: nobody has left
  it yet.
*/
export function arrangeTouchedQuestions(
  touched: TouchedFields,
  id: string,
  places: ItemPlaces,
): TouchedFields {
  const fields = touched[id];
  if (!fields) return touched;

  if (fields === "all") {
    if (!places.includes(null)) return touched;
    const known = places.flatMap((was, place) =>
      was === null ? [] : [`items.${place}.question`, `items.${place}.answer`],
    );
    return { ...touched, [id]: ["heading", "items", ...known] };
  }

  const moved = fields.flatMap((field) => {
    const [, was, name] = /^items\.(\d+)\.(\w+)$/.exec(field) ?? [];
    if (was === undefined) return [field];
    const place = places.indexOf(Number(was));
    return place === -1 ? [] : [`items.${place}.${name}`];
  });
  return { ...touched, [id]: moved };
}

/** The problems of a section that the seller may see now. */
export function shownProblems(section: DraftSection, touched: TouchedFields): LandingPageProblem[] {
  const fields = touched[section.id] ?? [];
  return landingPageProblems(section).filter(
    (problem) => fields === "all" || fields.includes(problem.field),
  );
}
