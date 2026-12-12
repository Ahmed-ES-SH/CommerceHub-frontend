"use client";

import { useLocale } from "@/app/hooks/global/useLocale";
import { messagesFor, type Messages } from "@/app/lib/global/translations";

// ==============================
// Types
// ==============================

// Nested keys over every namespace (English is the reference shape):
// "home"
// "home.street"
// "home.street.look"
type NestedKeys<T> = T extends object
  ? {
      [K in keyof T & string]:
        | K
        | (T[K] extends object ? `${K}.${NestedKeys<T[K]>}` : never);
    }[keyof T & string]
  : never;

// Resolve returned type from path
type PathValue<T, P extends string> = P extends `${infer K}.${infer Rest}`
  ? K extends keyof T
    ? PathValue<T[K], Rest>
    : never
  : P extends keyof T
    ? T[P]
    : never;

export type TranslationKey = NestedKeys<Messages>;

// ==============================
// Safe Getter (No any)
// ==============================

function getNestedValue<T, P extends NestedKeys<T>>(
  obj: T,
  path: P,
): PathValue<T, P> {
  const keys = path.split(".") as string[];

  let current: unknown = obj;

  for (const key of keys) {
    if (typeof current === "object" && current !== null && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      throw new Error(`Invalid translation path: ${path}`);
    }
  }

  return current as PathValue<T, P>;
}

// ==============================
// Hook
// ==============================

// Client components: useTranslation("home.street") returns that subtree.
export function useTranslation<P extends TranslationKey>(path: P) {
  const locale = useLocale();
  return getNestedValue(messagesFor(locale), path);
}
