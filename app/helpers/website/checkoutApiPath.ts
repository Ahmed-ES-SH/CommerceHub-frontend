/**
 * Laravel's checkout address of one store, or null for a name that would
 * change the path: encodeURIComponent leaves "." and ".." as they are, and
 * fetch resolves them.
 */
export function checkoutApiPath(storeSlug: string): `/api/checkout/${string}` | null {
  if (storeSlug === "." || storeSlug === "..") return null;
  return `/api/checkout/${encodeURIComponent(storeSlug)}`;
}
