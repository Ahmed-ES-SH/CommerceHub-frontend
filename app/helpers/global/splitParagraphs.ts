/**
 * Seller text is plain text: each line break starts a new paragraph, and
 * blank lines add nothing. The text is never turned into HTML.
 */
export function splitParagraphs(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}
