import type { Locale } from "@/app/lib/global/locales";

// English possessive for a store name: "Copper Kettle's", "Northwind Knits'"
// (DESIGN.md, Voice and Content). Arabic phrases need no possessive form.
export function possessive(name: string, locale: Locale): string {
  if (locale !== "en") return name;
  return name.endsWith("s") ? `${name}'` : `${name}'s`;
}
