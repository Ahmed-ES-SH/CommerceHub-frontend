// The curated store-face library (DESIGN.md, Store faces). A store picks one
// face; every place its name appears scales the face's optical base size by
// the role factor below, so names in very different faces look equally loud.

export type StoreFaceId =
  | "zilla-slab"
  | "young-serif"
  | "big-shoulders"
  | "courier-prime"
  | "silkscreen"
  | "fredoka";

export type StoreFace = {
  label: string;
  /** CSS font-family value, backed by a next/font variable. */
  family: string;
  weight: number;
  /** Optical base size in rem (`fs` in DESIGN.md). */
  baseSize: number;
  /** Letter-spacing in em. */
  tracking: number;
  /** Extra font-variation-settings, if the face needs an axis pinned. */
  variation?: string;
};

export const storeFaces: Record<StoreFaceId, StoreFace> = {
  "zilla-slab": {
    label: "Slab serif",
    family: "var(--font-store-zilla-slab), var(--font-readex), serif",
    weight: 700,
    baseSize: 1.6,
    tracking: 0,
  },
  "young-serif": {
    label: "Serif",
    family: "var(--font-store-young-serif), var(--font-readex), serif",
    weight: 400,
    baseSize: 1.35,
    tracking: 0,
  },
  "big-shoulders": {
    label: "Condensed",
    family: "var(--font-store-big-shoulders), var(--font-readex), sans-serif",
    weight: 800,
    baseSize: 1.9,
    tracking: 0.01,
    variation: "'opsz' 72",
  },
  "courier-prime": {
    label: "Typewriter",
    family: "var(--font-store-courier-prime), var(--font-readex), monospace",
    weight: 700,
    baseSize: 1.25,
    tracking: 0,
  },
  silkscreen: {
    label: "Pixel",
    family: "var(--font-store-silkscreen), var(--font-readex), monospace",
    weight: 400,
    baseSize: 1.05,
    tracking: 0,
  },
  fredoka: {
    label: "Rounded",
    family: "var(--font-store-fredoka), var(--font-readex), sans-serif",
    weight: 600,
    baseSize: 1.45,
    tracking: 0,
  },
};

/** Whether a saved or stored value names one of the faces. */
export function isStoreFaceId(value: unknown): value is StoreFaceId {
  return typeof value === "string" && Object.hasOwn(storeFaces, value);
}

/** Size factor per place a store name appears (DESIGN.md, Store faces). */
export const storeTypeFactors = {
  fascia: 1.05,
  verticalName: 1.02,
  phoneStrip: 0.82,
  productTag: 0.55,
  bag: 0.9,
  directory: 1.6,
  directoryCompact: 1.15,
} as const;

export type StoreTypeRole = keyof typeof storeTypeFactors;

/** The smallest size of a role in rem: the pixel and typewriter faces start small. */
const storeTypeFloors: Partial<Record<StoreTypeRole, number>> = { productTag: 0.8125 };

/** Inline style for a store name set in its own face at a given role. */
export function storeNameStyle(faceId: StoreFaceId, role: StoreTypeRole) {
  const face = storeFaces[faceId];
  const size = Math.max(face.baseSize * storeTypeFactors[role], storeTypeFloors[role] ?? 0);
  return {
    fontFamily: face.family,
    fontWeight: face.weight,
    fontSize: `${size.toFixed(3)}rem`,
    letterSpacing: `${face.tracking}em`,
    fontVariationSettings: face.variation,
    lineHeight: 1,
  };
}
