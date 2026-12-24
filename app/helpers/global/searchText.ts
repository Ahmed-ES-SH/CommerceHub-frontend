/** The longest search the order lists of the API take. */
export const ORDER_SEARCH_MAX_LENGTH = 100;

/** The search word as the API takes it, cut by characters as the API counts them, so none is split in two. */
export function searchText(value: string | undefined, maxLength: number): string {
  return Array.from(value?.trim() ?? "").slice(0, maxLength).join("");
}
