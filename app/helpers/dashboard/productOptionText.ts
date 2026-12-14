import type { ProductFormVersionValues } from "@/app/lib/dashboard/productFormSchema";

/*
  How option names and values are compared: trimmed and ignoring case, the way
  the API compares them.
*/

type Attributes = ProductFormVersionValues["attributes"];

export function normalText(text: string): string {
  return text.trim().toLowerCase();
}

export function sameText(first: string, second: string): boolean {
  return normalText(first) === normalText(second);
}

/**
  What makes an option unique in its product, whatever the order of its
  attributes. A kind with no name yet stands for itself, so two unnamed kinds
  are never mixed up.
*/
export function combinationOf(attributes: Attributes): string {
  return JSON.stringify(
    attributes
      .map(({ kind, name, value }) => [normalText(name) || `#${kind}`, normalText(value)])
      .sort(([first], [second]) => (first < second ? -1 : first > second ? 1 : 0)),
  );
}

/** An option's values, whatever its kinds are called. Compares options of the same kinds. */
export function valuesKey(attributes: Attributes, exceptKind?: string): string {
  return JSON.stringify(
    attributes
      .filter(({ kind }) => kind !== exceptKind)
      .map(({ kind, value }) => [kind, normalText(value)])
      .sort(([first], [second]) => (first < second ? -1 : first > second ? 1 : 0)),
  );
}

export function valueOfKind(attributes: Attributes, kind: string): string | undefined {
  return attributes.find((attribute) => attribute.kind === kind)?.value;
}
