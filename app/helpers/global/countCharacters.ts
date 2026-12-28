/*
  Characters as every landing page limit counts them, the way Laravel does:
  without the spaces at both ends, and by code point, so an emoji of one code
  point counts as one (a string's length would say two).
*/
export function countCharacters(text: string | null): number {
  return [...(text?.trim() ?? "")].length;
}
