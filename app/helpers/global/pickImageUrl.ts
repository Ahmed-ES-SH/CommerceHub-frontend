/** An API image sends one URL per size: the asked size, or else the first one there is. */
export function pickImageUrl(urls: Record<string, string>, size: string): string {
  return urls[size] ?? Object.values(urls)[0] ?? "";
}
