/*
  The limit of a product's photo (contracts/vendor.md, Catalog). The form and
  the upload handler read it from here.
*/

export const PRODUCT_PHOTO_MAX_MB = 4;
export const PRODUCT_PHOTO_MAX_BYTES = PRODUCT_PHOTO_MAX_MB * 1024 * 1024;
