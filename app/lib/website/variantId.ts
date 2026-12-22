/** A variant id in an address: at most 18 digits, so it always fits Laravel's bigint. */
export const VARIANT_ID_PATTERN = /^[1-9]\d{0,17}$/;
