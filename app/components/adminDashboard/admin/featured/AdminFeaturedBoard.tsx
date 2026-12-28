"use client";

import AdminFeaturedHeading from "@/app/components/adminDashboard/admin/featured/AdminFeaturedHeading";
import AdminFeaturedNominations from "@/app/components/adminDashboard/admin/featured/AdminFeaturedNominations";
import AdminFeaturedNow from "@/app/components/adminDashboard/admin/featured/AdminFeaturedNow";
import AdminFeaturedQuestionDialog from "@/app/components/adminDashboard/admin/featured/AdminFeaturedQuestionDialog";
import AdminFeaturedSearchDialog from "@/app/components/adminDashboard/admin/featured/AdminFeaturedSearchDialog";
import { featuredActionFailure } from "@/app/helpers/dashboard/adminFeaturedView";
import { useAdminFeaturedDecisions } from "@/app/hooks/dashboard/useAdminFeaturedDecisions";
import { useAdminFeaturedSearch } from "@/app/hooks/dashboard/useAdminFeaturedSearch";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminFeaturedLists } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The whole page after loading. The lists come from the server and are read again after a decision. */
export default function AdminFeaturedBoard({
  locale,
  lists,
}: {
  locale: Locale;
  lists: AdminFeaturedLists;
}) {
  const search = useAdminFeaturedSearch();
  const decisions = useAdminFeaturedDecisions(search);
  const board = { ...decisions, lists };
  const t = useTranslation("featured.actions");
  const { question, failed } = board;
  const inlineFailure = failed && failed.place !== "search" && !board.open ? failed : null;

  function openSearch() {
    // A running decision says its message on the page, which the dialog would cover.
    if (board.busy) return;
    board.dismiss();
    search.open();
  }

  return (
    <>
      <AdminFeaturedHeading
        onOpenSearch={openSearch}
        searchOpen={search.isOpen}
        busy={board.busy}
        mainAction={lists.nominated.length === 0}
      />
      <div role="alert" className="sr-only">
        {inlineFailure && featuredActionFailure(t[inlineFailure.decision].failed, inlineFailure.product)}
      </div>
      <AdminFeaturedNominations locale={locale} nominated={lists.nominated} board={board} />
      <AdminFeaturedNow locale={locale} featured={lists.featured} board={board} />
      <AdminFeaturedSearchDialog locale={locale} search={search} board={board} />
      {question && <AdminFeaturedQuestionDialog board={board} question={question} />}
    </>
  );
}
