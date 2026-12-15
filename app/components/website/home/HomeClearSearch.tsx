"use client";

import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useHomeSearch } from "@/app/hooks/website/useHomeSearch";

// "Clear search": empties the search and puts the focus back in its field.
export default function HomeClearSearch() {
  const t = useTranslation("home.featured");
  const { search, inputRef } = useHomeSearch();

  return (
    <PillButton
      onClick={() => {
        search("");
        inputRef.current?.focus();
      }}
    >
      {t.clear}
    </PillButton>
  );
}
