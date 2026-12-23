import { isHexColor } from "@/app/helpers/global/colorMath";
import { storeLogoUrl } from "@/app/helpers/website/catalogMappers";
import type { ApiVendorStore, ThemeChoice } from "@/app/lib/dashboard/vendorStoreSchemas";
import { isStoreFaceId, type StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  What the server holds of the seller's store, as Create store and Store
  settings edit it, and what a form changes of it. The server reads it, and the
  browser reads it again from every answer to a save.
*/

export type SavedStore = {
  /** Every change names it, so a page left open for a deleted store can't change the next one. */
  id: number;
  name: string;
  description: string;
  /** Null while none is saved: the page shows its default, and sending saves it. */
  color: string | null;
  face: StoreFaceId | null;
  logoUrl: string | null;
};

export type RejectedStore = {
  slug: string;
  /** The admin's own words. */
  reason: string | null;
  /** Set only while the store's resends are used up. */
  resubmitAvailableAt: string | null;
  saved: SavedStore;
};

/** What the form holds that can be saved. The address is not one: it never changes. */
export type StoreEdits = {
  name: string;
  description: string;
  color: string;
  face: StoreFaceId;
  logo: File | null;
  removeLogo: boolean;
};

export type StoreTextChanges = { name?: string; description?: string; theme?: ThemeChoice };

export function savedStoreOf(store: ApiVendorStore): SavedStore {
  const { primary_color: color, font, face: sampleFace } = store.theme;
  const face = font ?? sampleFace;
  return {
    id: store.id,
    name: store.name,
    description: store.description ?? "",
    color: color && isHexColor(color) ? color.toLowerCase() : null,
    face: isStoreFaceId(face) ? face : null,
    logoUrl: storeLogoUrl(store.logo),
  };
}

export function rejectedStoreOf(store: ApiVendorStore): RejectedStore {
  return {
    slug: store.slug,
    reason: store.status_reason,
    resubmitAvailableAt: store.resubmit_available_at,
    saved: savedStoreOf(store),
  };
}

function orNull(changes: StoreTextChanges): StoreTextChanges | null {
  return Object.keys(changes).length > 0 ? changes : null;
}

/** The name and the description that differ from the saved ones, or null when neither does. */
export function nameAndDescriptionChanges(
  edits: Pick<StoreEdits, "name" | "description">,
  saved: Pick<SavedStore, "name" | "description">,
): StoreTextChanges | null {
  const changes: StoreTextChanges = {};
  const name = edits.name.trim();
  const description = edits.description.trim();
  if (name !== saved.name) changes.name = name;
  if (description !== saved.description) changes.description = description;
  return orNull(changes);
}

/** The texts and the look that differ from the saved ones, or null when none do. */
export function storeTextChanges(edits: StoreEdits, saved: SavedStore): StoreTextChanges | null {
  const changes: StoreTextChanges = { ...nameAndDescriptionChanges(edits, saved) };
  const color = edits.color.trim().toLowerCase();
  // The two are one choice: Laravel takes them together.
  if (color !== saved.color || edits.face !== saved.face) {
    changes.theme = { primary_color: color, font: edits.face };
  }
  return orNull(changes);
}

export function hasUnsavedEdits(edits: StoreEdits, saved: SavedStore): boolean {
  const changesLogo = edits.logo !== null || edits.removeLogo;
  return changesLogo || storeTextChanges(edits, saved) !== null;
}
