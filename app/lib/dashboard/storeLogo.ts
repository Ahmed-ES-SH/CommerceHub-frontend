/*
  The limit of a store's logo (contracts/vendor.md, Store). The form and the
  upload handler read it from here.
*/

export const STORE_LOGO_MAX_MB = 2;
export const STORE_LOGO_MAX_BYTES = STORE_LOGO_MAX_MB * 1024 * 1024;
/** The only kinds of image Laravel takes for a logo. */
export const STORE_LOGO_TYPES: readonly string[] = ["image/jpeg", "image/png", "image/webp"];
