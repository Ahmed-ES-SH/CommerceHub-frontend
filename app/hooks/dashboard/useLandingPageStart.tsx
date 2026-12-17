"use client";

import { useEffect, useEffectEvent } from "react";
import {
  isSectionType,
  type StoreSectionType,
} from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  What the builder opens with: the section that the address names
  ("?section="), or one of a type ("?add="), which is new unless the draft has
  one already, as routes.vendor.landingPage writes them. Both leave the
  address once read, so a reload or a return to the page never adds a second
  section. Without them the first section is selected from xl, where the
  list and the form share a pane; below xl the builder starts on the list.
  Opening the page takes no focus.
*/
export function useLandingPageStart({
  onSection,
  onAdd,
  onFirst,
}: {
  /** Both answer whether something opened. */
  onSection: (id: string) => boolean;
  onAdd: (type: StoreSectionType) => boolean;
  onFirst: () => void;
}) {
  const start = useEffectEvent(() => {
    const { pathname, search, hash } = window.location;
    const params = new URLSearchParams(search);
    const add = params.get("add");
    const section = params.get("section");

    if (add !== null || section !== null) {
      params.delete("add");
      params.delete("section");
      const rest = params.size > 0 ? `?${params}` : "";
      window.history.replaceState(null, "", `${pathname}${rest}${hash}`);
    }

    if (add !== null && isSectionType(add) && onAdd(add)) return;
    if (section !== null && onSection(section)) return;
    if (window.matchMedia("(min-width: 1280px)").matches) onFirst();
  });

  useEffect(() => start(), []);
}
