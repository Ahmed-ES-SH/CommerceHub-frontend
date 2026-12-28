import { savedStoreOf } from "@/app/helpers/dashboard/savedStore";
import { contrastRatio, parseHexColor } from "@/app/helpers/global/colorMath";
import { storeColors } from "@/app/helpers/global/storeColors";
import { mapTheme } from "@/app/helpers/website/catalogMappers";
import type { ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";

/** What a seller chooses on Store theme; every other color is worked out from it. */
export type StoreLook = {
  /** The chosen color as #rrggbb, before it is made readable. */
  color: string;
  face: StoreFaceId;
};

/**
 * The look of the saved store: the color as the seller chose it, not the
 * darkened one that pages show. Where none is saved, or the typeface is one
 * the app doesn't have, it is what shoppers see instead.
 */
export function storeLookOf(store: ApiVendorStore): StoreLook {
  const shown = mapTheme(store.theme);
  return { color: savedStoreOf(store).color ?? shown.primary_color, face: shown.face };
}

/** The typed code as #rrggbb, with or without its # sign, or null when it isn't a color. */
export function parseStoreColor(typed: string): string | null {
  const digits = /^#?([\da-f]{6})$/i.exec(typed.trim())?.[1];
  return digits ? `#${digits.toLowerCase()}` : null;
}

/** The code as build notes 19 write it, such as #C8461E. */
export function storeColorCode(color: string): string {
  return color.toUpperCase();
}

/** Neither white nor dark text could be read on this color, so the store uses a darker one. */
export function isColorDarkened(color: string): boolean {
  return storeColors(color).primary_color !== color;
}

/**
 * How well a text color reads on its ground, as 5.1 in "5.1 to 1". Cut to one
 * decimal, never rounded up, so the number never promises too much.
 */
export function textContrast(text: string, ground: string): number {
  return Math.floor(contrastRatio(parseHexColor(text), parseHexColor(ground)) * 10) / 10;
}

/** The store wearing a look that isn't saved yet, for the previews. */
export function storeWithLook(store: StoreCard, look: StoreLook): StoreCard {
  return {
    ...store,
    theme: { ...store.theme, ...storeColors(look.color), face: look.face },
  };
}
