/**
 * The store slug in a storefront address: /{locale}/s/{storeSlug}/... The
 * not-found pages get no params, so the slug comes from the address.
 */
export function storeSlugFromPath(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  const index = parts.indexOf("s");
  return index >= 0 ? (parts[index + 1] ?? "") : "";
}
