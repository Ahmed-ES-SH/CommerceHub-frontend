"use client";

import Link from "next/link";
import { useHomeHasFeatured } from "@/app/hooks/global/useHomeHasFeatured";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* "Featured" in the header. It stays out while the home page has no such section. */
export default function HeaderFeaturedLink({ locale, className }: { locale: Locale; className: string }) {
  const t = useTranslation("common.header");
  if (!useHomeHasFeatured()) return null;

  return (
    <Link href={routes.home(locale) + "#featured"} className={className}>
      {t.featured}
    </Link>
  );
}
