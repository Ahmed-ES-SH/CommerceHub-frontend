import { storeColors } from "@/app/helpers/global/storeColors";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";

/** What a seller chooses on Store theme; every other color is worked out from it. */
export type StoreLook = {
  /** The chosen color as #rrggbb, before it is made readable. */
  color: string;
  face: StoreFaceId;
};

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

/** The store wearing a look that isn't saved yet, for the previews. */
export function storeWithLook(store: StoreCard, look: StoreLook): StoreCard {
  return {
    ...store,
    theme: { ...store.theme, ...storeColors(look.color), face: look.face },
  };
}
