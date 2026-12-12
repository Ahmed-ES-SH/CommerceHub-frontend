// Wraps vendor or user text in Unicode isolates (FSI … PDI), the plain-text
// twin of <bdi>, for strings that cannot hold markup: toasts, aria-labels.
export function isolate(text: string): string {
  return `⁨${text}⁩`;
}
