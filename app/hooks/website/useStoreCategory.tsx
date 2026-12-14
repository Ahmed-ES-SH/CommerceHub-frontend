"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/**
 * The product grid's category pills. The page's address is the source of
 * truth, so the active category survives a reload, the back button and a
 * copied link, and the storefront page reads it back on the server.
 */
export function useStoreCategory(locale: Locale, storeSlug: string) {
  const router = useRouter();

  return useCallback(
    (category: string | null) => {
      router.push(routes.store(locale, storeSlug, category ?? undefined), { scroll: false });
    },
    [locale, router, storeSlug],
  );
}
