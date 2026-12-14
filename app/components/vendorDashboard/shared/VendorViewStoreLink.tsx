"use client";

import Link from "next/link";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeForScenario } from "@/app/helpers/dashboard/storeForScenario";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The link to the seller's own storefront. A store that is not open has no
  storefront to show, so the link is gone (build notes 04). The store comes
  from the server; only the state switch in the address replaces it. The
  underline sits under the word, while the touch target keeps the height of
  a finger.
*/
export default function VendorViewStoreLink({
  locale,
  store,
}: {
  locale: Locale;
  store: VendorStore;
}) {
  const scenario = useMockScenario();
  const t = useTranslation("vendorFrame.topBar");
  const shown = storeForScenario(store, scenario);

  if (shown.status !== "active") return null;

  return (
    <Link
      href={routes.store(locale, shown.slug)}
      className="inline-flex min-h-11 items-center no-underline"
    >
      <span className="border-b-2 border-transparent py-1 text-[0.95rem] font-semibold text-canvas-white transition-colors duration-150 hover:border-canvas-white">
        {t.viewStore}
      </span>
    </Link>
  );
}
