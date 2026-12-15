/** The list with the item at `from` standing at `to`; a place outside the list changes nothing. */
export function moveItem<T>(items: readonly T[], from: number, to: number): T[] {
  if (from === to || !(from in items) || !(to in items)) return [...items];
  const others = items.filter((_, index) => index !== from);
  return [...others.slice(0, to), items[from], ...others.slice(to)];
}
