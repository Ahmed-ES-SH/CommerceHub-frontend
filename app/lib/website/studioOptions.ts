import type { StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  The studio's starting choices (DESIGN.md, Store colors and Studio Band).
  Swatch colors are store-layer data, like a store's own `c`; labels come
  from the home.studio translations.
*/
export const studioSwatches = [
  { id: "paprika", color: "#c8461e" },
  { id: "teal", color: "#0f766e" },
  { id: "violet", color: "#7c3aed" },
  { id: "blush", color: "#f4b6c2" },
  { id: "sage", color: "#c9e4ca" },
  { id: "navy", color: "#2e3a59" },
  { id: "mustard", color: "#e0a526" },
] as const;

export const studioFaces = [
  { id: "condensed", face: "big-shoulders" },
  { id: "serif", face: "young-serif" },
  { id: "typewriter", face: "courier-prime" },
  { id: "rounded", face: "fredoka" },
  { id: "pixel", face: "silkscreen" },
] as const satisfies readonly { id: string; face: StoreFaceId }[];

export type StudioSwatchId = (typeof studioSwatches)[number]["id"];
export type StudioFaceId = (typeof studioFaces)[number]["id"];

/** DESIGN.md, Studio Band: a store name is at most 20 characters. */
export const STORE_NAME_MAX = 20;
