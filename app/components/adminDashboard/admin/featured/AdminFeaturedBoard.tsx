"use client";

import AdminFeaturedNominations from "@/app/components/adminDashboard/admin/featured/AdminFeaturedNominations";
import AdminFeaturedNow from "@/app/components/adminDashboard/admin/featured/AdminFeaturedNow";
import AdminFeaturedQuestionDialog from "@/app/components/adminDashboard/admin/featured/AdminFeaturedQuestionDialog";
import AdminFeaturedSearch from "@/app/components/adminDashboard/admin/featured/AdminFeaturedSearch";
import { useAdminFeatured } from "@/app/hooks/dashboard/useAdminFeatured";
import type { AdminFeaturedData } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The whole page after loading. One decision moves the nominations, the featured products and the search together. */
export default function AdminFeaturedBoard({
  locale,
  server,
  q,
  scenario,
}: {
  locale: Locale;
  server: AdminFeaturedData;
  q: string;
  scenario: string;
}) {
  const board = useAdminFeatured(server);
  const { lists, results, question } = board;

  return (
    <>
      <AdminFeaturedNominations locale={locale} nominated={lists.nominated} board={board} />
      <AdminFeaturedNow locale={locale} featured={lists.featured} board={board} />
      <AdminFeaturedSearch
        locale={locale}
        q={q}
        scenario={scenario}
        results={results}
        mainAction={lists.nominated.length === 0}
        board={board}
      />
      {question && <AdminFeaturedQuestionDialog board={board} question={question} />}
    </>
  );
}
