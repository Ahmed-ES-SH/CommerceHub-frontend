import type { Locale } from "@/app/lib/global/locales";
import { messagesFor, type Messages, type Namespace } from "@/app/lib/global/translations";

// Server only: the namespaces a layout, or a page that renders <SiteChrome>, hands to <TranslationsProvider>.
export function pickMessages(locale: Locale, namespaces: readonly Namespace[]): Partial<Messages> {
  const all = messagesFor(locale);
  // fromEntries() loses which value belongs to which key; the map keeps them paired.
  return Object.fromEntries(
    namespaces.map((namespace) => [namespace, all[namespace]]),
  ) as Partial<Messages>;
}
