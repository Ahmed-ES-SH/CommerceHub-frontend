import type { StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  The choices the Create store page offers (DESIGN.md, Store faces). The
  register page offers five of them (app/lib/global/studioOptions.ts); a
  store may also wear the slab face, so all six are here with their words.
*/

export const createStoreFaces = [
  { id: "condensed", face: "big-shoulders" },
  { id: "serif", face: "young-serif" },
  { id: "slab", face: "zilla-slab" },
  { id: "typewriter", face: "courier-prime" },
  { id: "rounded", face: "fredoka" },
  { id: "pixel", face: "silkscreen" },
] as const satisfies readonly { id: string; face: StoreFaceId }[];

/** The color the form starts with (DESIGN.md, Studio Band: Paprika). */
export const DEFAULT_STORE_COLOR = "#c8461e";

/**
 * A name written in Arabic falls back to Readex Pro in every store face
 * (DESIGN.md, Arabic type), so the page says so next to the face cards.
 */
export function isArabicStoreName(name: string): boolean {
  return /[\u0600-\u06ff]/.test(name);
}

/** The letters the directory row and the bag show for a store. */
export function storeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }
  return name.trim().slice(0, 2).toUpperCase();
}
