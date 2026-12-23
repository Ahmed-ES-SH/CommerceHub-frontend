"use client";

import { useSyncExternalStore } from "react";
import { storeLink } from "@/app/helpers/dashboard/storeLink";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** The host does not change while the page stands. */
function subscribe(): () => void {
  return () => {};
}

/** A shopfront's whole address. Only the browser knows the host, so the server shows the path. */
export function useStoreLink(locale: Locale, slug: string): string {
  return useSyncExternalStore(
    subscribe,
    () => storeLink(locale, slug),
    () => routes.store(locale, slug),
  );
}
