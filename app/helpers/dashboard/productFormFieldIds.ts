/*
  The element ids of the product form. The summary, the focus and the fields
  share them, and they follow the keys, not the places in the list.
*/

export const basicFieldIds = {
  name: "product-name",
  slug: "product-slug",
  description: "product-description",
  category: "product-category",
} as const;

export const photoFieldId = (
  key: string,
  part: "tile" | "earlier" | "later" | "remove" | "retry" | "main",
): string => `${key}-${part}`;

export const optionsTitleId = "product-options-title";
export const addKindId = "product-options-add-kind";

export const kindFieldId = {
  name: (key: string) => `${key}-name`,
  /** "Add value", or the field it opens: only one of them is there at a time. */
  add: (key: string) => `${key}-add`,
  remove: (key: string, index: number) => `${key}-remove-${index}`,
};

export type VersionField = "option" | "sku" | "price" | "compareAt" | "stock";

export const versionFieldId = (
  key: string,
  part: VersionField | "toggle" | "fields" | "remove",
): string => `version-${key}-${part}`;
