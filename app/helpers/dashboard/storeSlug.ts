import { isArabicStoreName } from "@/app/lib/dashboard/createStoreOptions";
import { STORE_SLUG_MAX, STORE_SLUG_PATTERN } from "@/app/lib/dashboard/createStoreSchema";

/*
  The web address of a store: the Latin form of its name, and whether what was
  typed can be an address at all (data model, Store.slug).
*/

/** Arabic letters, written the way a seller would type them in Latin. */
const ARABIC_LETTERS: Record<string, string> = {
  "ا": "a",
  "أ": "a",
  "إ": "i",
  "آ": "aa",
  "ء": "",
  "ؤ": "u",
  "ئ": "i",
  "ب": "b",
  "ت": "t",
  "ث": "th",
  "ج": "j",
  "ح": "h",
  "خ": "kh",
  "د": "d",
  "ذ": "dh",
  "ر": "r",
  "ز": "z",
  "س": "s",
  "ش": "sh",
  "ص": "s",
  "ض": "d",
  "ط": "t",
  "ظ": "z",
  "ع": "a",
  "غ": "gh",
  "ف": "f",
  "ق": "q",
  "ك": "k",
  "ل": "l",
  "م": "m",
  "ن": "n",
  "ه": "h",
  "و": "w",
  "ي": "y",
  "ى": "a",
  "ة": "h",
};

function transliterate(name: string): string {
  return name.replace(/[\u0600-\u06ff]/g, (letter) => ARABIC_LETTERS[letter] ?? "");
}

/**
 * The address the name suggests: lowercase Latin letters, numbers and single
 * hyphens (data model, Store.slug). A name written in Arabic is written in
 * Latin first, so the seller gets an address to change rather than a blank
 * field.
 */
export function suggestStoreSlug(name: string): string {
  return transliterate(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, STORE_SLUG_MAX)
    .replace(/-+$/, "");
}

/**
 * The address a new store starts with: it follows the name, except an Arabic
 * one. Arabic written in Latin loses its vowels and is hard to read, and an
 * address can never be changed, so the seller chooses it.
 */
export function followedStoreSlug(name: string): string {
  return isArabicStoreName(name) ? "" : suggestStoreSlug(name);
}

/** Whether the address is written as one may be: only then is it worth asking about. */
export function isCheckableSlug(slug: string): boolean {
  return slug.length <= STORE_SLUG_MAX && STORE_SLUG_PATTERN.test(slug);
}
