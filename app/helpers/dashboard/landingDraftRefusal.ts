import { draftKey } from "@/app/helpers/global/storePageMappers";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";

/*
  A draft that Laravel refused with 422. `sections.N` counts in the list that
  was sent, so each named section is kept by its id, with what was sent of it.
*/

/** `field` is the path inside the section's props; null when the refusal names none. */
export type RefusedPlace = { sectionId: string; sectionKey: string; field: string | null };

export type DraftRefusal = {
  /** The key of the refused draft, which is not sent again. */
  key: string;
  places: RefusedPlace[];
};

const SECTION_KEY = /^sections\.(\d+)(?:\.props\.(.+))?/;

/** A pick such as "product_ids.2" belongs to the field that holds the list. */
const PICK_IN_LIST = /^(product_ids|category_ids)\.\d+$/;

export function refusalOf(sent: DraftSection[], fields: string[]): DraftRefusal {
  const places = fields.flatMap((key): RefusedPlace[] => {
    const [, position, field] = SECTION_KEY.exec(key) ?? [];
    const section = sent[Number(position)];
    if (!section) return [];
    const sectionKey = draftKey([section]);
    return [{ sectionId: section.id, sectionKey, field: field?.replace(PICK_IN_LIST, "$1") ?? null }];
  });
  return { key: draftKey(sent), places };
}

/** The refused places whose section still stands as it was sent. */
export function standingPlaces({ places }: DraftRefusal, sections: DraftSection[]): RefusedPlace[] {
  const keys = new Map(sections.map((section) => [section.id, draftKey([section])]));
  return places.filter((place) => keys.get(place.sectionId) === place.sectionKey);
}
