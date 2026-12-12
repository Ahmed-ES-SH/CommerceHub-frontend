"use client";

import Street from "@/app/components/website/shared/Street";
import { useHomeSearch } from "@/app/hooks/website/useHomeSearch";

// The home street, driven by the live awning search. "See every match" in
// the street note scrolls to the results grid just below.
export default function HomeStreet() {
  const { stores, windows, term, hitsByStore, openSlug, picked, passKey, openFront } = useHomeSearch();

  return (
    <Street
      stores={stores}
      windows={windows}
      term={term}
      hitsByStore={hitsByStore}
      openSlug={openSlug}
      picked={picked}
      passKey={passKey}
      onOpenFront={openFront}
      matchesHref="#featured"
    />
  );
}
