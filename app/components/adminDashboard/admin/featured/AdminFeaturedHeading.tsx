"use client";

import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_FEATURED_IDS } from "@/app/lib/dashboard/adminFeaturedIds";

/* The title and the header action that opens the product search dialog. */
export default function AdminFeaturedHeading({
  onOpenSearch,
  searchOpen = false,
  mainAction = false,
}: {
  onOpenSearch?: () => void;
  searchOpen?: boolean;
  mainAction?: boolean;
} = {}) {
  const t = useTranslation("featured");

  return (
    <DashboardPageHeading
      title={t.title}
      description={t.subtitle}
      action={
        onOpenSearch ? (
          <PillButton
            id={ADMIN_FEATURED_IDS.searchOpen}
            variant={mainAction ? "accent" : "line"}
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            onClick={onOpenSearch}
            className="min-h-11 shrink-0 px-5"
          >
            {t.openSearch}
          </PillButton>
        ) : undefined
      }
    />
  );
}
