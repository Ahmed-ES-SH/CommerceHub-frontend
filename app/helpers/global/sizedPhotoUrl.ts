/**
 * The address of a square photo for a place `size` CSS pixels wide, at twice
 * that for sharp screens. next.config.ts serves images as they are, so the
 * page asks the photo host for a small file itself. An address on another
 * host is returned unchanged.
 */
export function sizedPhotoUrl(url: string, size: number): string {
  if (!url.startsWith("https://images.unsplash.com/")) return url;
  const sized = new URL(url);
  sized.searchParams.set("w", String(size * 2));
  sized.searchParams.set("h", String(size * 2));
  return sized.href;
}
