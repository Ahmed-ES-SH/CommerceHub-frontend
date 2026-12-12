import { messagesFor, type Messages, type Namespace } from "@/app/lib/global/translations";

// Server components: getTranslations(locale, "home") returns that namespace.
export function getTranslations(locale: string): Messages;
export function getTranslations<K extends Namespace>(locale: string, namespace: K): Messages[K];
export function getTranslations(locale: string, namespace?: Namespace) {
  const translations = messagesFor(locale);
  return namespace ? translations[namespace] : translations;
}
