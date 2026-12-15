import type {
  StoreSectionPropsByType,
  StoreSectionType,
} from "@/app/lib/global/storeSections/storeSectionSchemas";

/** What every field of a section's form shares. */
export type SectionFormFields = {
  sectionId: string;
  /** A suspended store is read-only. */
  disabled: boolean;
  /** The message under a field, once the seller may see it. */
  errorOf: (field: string) => string | undefined;
  onLeave: (field: string) => void;
};

/** Where each question of an FAQ's new list stood before; null is a new, empty one. */
export type ItemPlaces = readonly (number | null)[];

/** The form of one section type: its draft props, and a change to some of them. */
export type SectionFormProps<T extends StoreSectionType> = {
  form: SectionFormFields;
  data: StoreSectionPropsByType[T];
  onChange: (change: Partial<StoreSectionPropsByType[T]>) => void;
};
