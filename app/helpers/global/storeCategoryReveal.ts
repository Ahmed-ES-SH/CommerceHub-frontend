/*
  A category tile and the product grid are separate client components, so a
  tile's press reaches the grid only after the filtered page has rendered.
  The tile marks its category here; the grid takes the mark once it renders
  that category, then brings itself into view.

  Pressing the tile of the category already shown changes no state, so no
  render follows to take the mark. The tile also announces the press, and a
  grid that already shows that category takes the mark at once.
*/
let requestedCategory: string | null = null;

const revealEvent = "storefront:category-reveal";

/** Marks the category a pressed tile is asking the page to show. */
export function requestStoreCategoryReveal(categorySlug: string): void {
  requestedCategory = categorySlug;
  window.dispatchEvent(new Event(revealEvent));
}

/** A pill press is the visitor's own filter change, so it drops any waiting reveal. */
export function clearStoreCategoryReveal(): void {
  requestedCategory = null;
}

/**
 * True for the render that first shows `activeCategory` after a tile press.
 * Anything else leaves the mark alone, so a Suspense fallback or a filter
 * pill never consumes it, and a pill's change moves nothing.
 */
export function takeStoreCategoryReveal(activeCategory: string | null): boolean {
  if (activeCategory === null || activeCategory !== requestedCategory) return false;
  requestedCategory = null;
  return true;
}

/** Calls `listener` whenever a tile asks for a reveal, so the grid can answer at once. */
export function subscribeStoreCategoryReveal(listener: () => void): () => void {
  window.addEventListener(revealEvent, listener);
  return () => window.removeEventListener(revealEvent, listener);
}

/** Brings the product grid into view and moves focus to its heading. */
export function revealStoreProductGrid(): void {
  const grid = document.querySelector<HTMLElement>("[data-store-products-grid]");
  if (!grid) return;
  const heading = grid.querySelector<HTMLElement>("[data-store-products-heading]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  heading?.focus({ preventScroll: true });
  grid.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}
