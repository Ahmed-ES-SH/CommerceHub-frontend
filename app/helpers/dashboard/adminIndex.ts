export function addressText(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : undefined;
}

export function adminPageNumber(requested: string | string[] | undefined): number {
  const pageText = addressText(requested);
  if (!pageText || !/^\d+$/.test(pageText)) return 1;
  const page = Number(pageText);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function matchingText(haystack: string, requested: string | string[] | undefined): boolean {
  const term = addressText(requested)?.trim().toLocaleLowerCase();
  return !term || haystack.toLocaleLowerCase().includes(term);
}
