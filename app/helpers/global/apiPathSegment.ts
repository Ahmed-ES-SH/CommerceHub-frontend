/**
 * A visitor's value as one segment of a Laravel path, or null for one that
 * would change the path: encodeURIComponent leaves "." and ".." as they are,
 * and fetch resolves them.
 */
export function apiPathSegment(value: string): string | null {
  if (value === "." || value === "..") return null;
  return encodeURIComponent(value);
}
