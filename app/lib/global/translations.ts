import { defaultLocale, hasLocale, locales, type Locale } from "@/app/lib/global/locales";

/*
  Translation registry (AGENTS.md, Arabic and English).

  Messages live in app/translations/<locale>/<namespace>.json. The glob below
  loads every namespace file at build time, so adding a namespace needs no
  import: create en/<name>.json and ar/<name>.json, then add ONE line to
  `Messages` so TypeScript knows its shape (English is the reference).
  `npm run check:translations` fails when a file has no line here, a key is
  missing from either locale, or a value is empty.
*/
export type Messages = {
  meta: typeof import("@/app/translations/en/meta.json");
  common: typeof import("@/app/translations/en/common.json");
  home: typeof import("@/app/translations/en/home.json");
  directory: typeof import("@/app/translations/en/directory.json");
  storefront: typeof import("@/app/translations/en/storefront.json");
  auth: typeof import("@/app/translations/en/auth.json");
  street: typeof import("@/app/translations/en/street.json");
  search: typeof import("@/app/translations/en/search.json");
};

export type Namespace = keyof Messages;

const files = import.meta.glob<Record<string, unknown>>("../../translations/*/*.json", {
  eager: true,
  import: "default",
});

function collect(): Record<Locale, Messages> {
  const byLocale = Object.fromEntries(locales.map((locale) => [locale, {}])) as Record<
    Locale,
    Record<string, unknown>
  >;
  for (const [path, value] of Object.entries(files)) {
    const match = path.match(/\/translations\/([^/]+)\/([^/]+)\.json$/);
    if (match && hasLocale(match[1])) byLocale[match[1]][match[2]] = value;
  }
  // The shape is guaranteed by check:translations, not by the glob.
  return byLocale as Record<Locale, Messages>;
}

export const messages = collect();

export function messagesFor(locale: string): Messages {
  return messages[hasLocale(locale) ? locale : defaultLocale];
}
