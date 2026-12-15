/** Moves the focus to the first of these elements that stands on the page. */
export function focusFirst(ids: string[]): void {
  for (const id of ids) {
    const element = document.getElementById(id);
    if (element) return element.focus();
  }
}
