/** A photo picked on this device: only the browser can read it, so next/image must not optimize it. */
export function isPickedPhoto(url: string): boolean {
  return url.startsWith("blob:");
}
