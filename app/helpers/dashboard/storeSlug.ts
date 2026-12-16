import { isArabicStoreName } from "@/app/lib/dashboard/createStoreOptions";
import { STORE_SLUG_MAX } from "@/app/lib/dashboard/createStoreSchema";

/*
  The web address of a store: the Latin form of its name, and the addresses
  that are already taken (data model, Store.slug).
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

/** The addresses the sample shops already use. */
const TAKEN_SLUGS = new Set([
  "northwind-knits",
  "salt-lane-tea",
  "copper-kettle",
  "paper-and-pine",
  "byte-bazaar",
  "moss-and-mortar",
  "rusty-spoke",
  "petal-and-pumice",
]);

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

export function isTakenSlug(slug: string): boolean {
  return TAKEN_SLUGS.has(slug);
}

/** The address to try instead when the typed one is taken. */
export function nextFreeSlug(slug: string): string {
  const match = /^(.*)-(\d+)$/.exec(slug);
  const stem = match ? match[1] : slug;
  let number = match ? Number(match[2]) + 1 : 2;
  let candidate = `${stem}-${number}`;
  while (TAKEN_SLUGS.has(candidate)) {
    number += 1;
    candidate = `${stem}-${number}`;
  }
  return candidate;
}
