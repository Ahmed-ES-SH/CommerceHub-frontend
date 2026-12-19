"use client";

import AdminFeaturedHeading from "@/app/components/adminDashboard/admin/featured/AdminFeaturedHeading";
import AdminFeaturedNominations from "@/app/components/adminDashboard/admin/featured/AdminFeaturedNominations";
import AdminFeaturedNow from "@/app/components/adminDashboard/admin/featured/AdminFeaturedNow";
import AdminFeaturedQuestionDialog from "@/app/components/adminDashboard/admin/featured/AdminFeaturedQuestionDialog";
import AdminFeaturedSearchDialog from "@/app/components/adminDashboard/admin/featured/AdminFeaturedSearchDialog";
import { featuredActionFailure } from "@/app/helpers/dashboard/adminFeaturedView";
import { useAdminFeatured } from "@/app/hooks/dashboard/useAdminFeatured";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminFeaturedData } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The whole page after loading. One decision moves the nominations, the featured products and the search together. */
export default function AdminFeaturedBoard({
  locale,
  server,
  q,
}: {
  locale: Locale;
  server: AdminFeaturedData;
  q: string;
}) {
  const board = useAdminFeatured(server, q);
  const t = useTranslation("featured.actions");
  const { lists, question, failed } = board;
  const inlineFailure = failed && failed.place !== "search" && !board.open ? failed : null;

  return (
    <>
      <AdminFeaturedHeading
        onOpenSearch={board.openSearch}
        searchOpen={board.searchOpen}
        mainAction={lists.nominated.length === 0}
      />
      <div role="alert" className="sr-only">
        {inlineFailure && featuredActionFailure(t[inlineFailure.decision].failed, inlineFailure.product)}
      </div>
      <AdminFeaturedNominations locale={locale} nominated={lists.nominated} board={board} />
      <AdminFeaturedNow locale={locale} featured={lists.featured} board={board} />
      <AdminFeaturedSearchDialog locale={locale} q={q} results={board.results} board={board} />
      {question && <AdminFeaturedQuestionDialog board={board} question={question} />}
    </>
  );
}
