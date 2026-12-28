"use client";

import { useEffect, useRef } from "react";
import AdminFeaturedResults from "@/app/components/adminDashboard/admin/featured/AdminFeaturedResults";
import AdminFeaturedSearchStatus from "@/app/components/adminDashboard/admin/featured/AdminFeaturedSearchStatus";
import DialogShell from "@/app/components/global/DialogShell";
import SearchInput from "@/app/components/global/SearchInput";
import { featuredActionFailure } from "@/app/helpers/dashboard/adminFeaturedView";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeaturedDecisions";
import type { AdminFeaturedSearch } from "@/app/hooks/dashboard/useAdminFeaturedSearch";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { PRODUCT_SEARCH_MAX_LENGTH } from "@/app/lib/dashboard/adminConstants";
import type { Locale } from "@/app/lib/global/locales";

/* "Feature any product" in a dialog: live search, outcomes and rows. The search lives only while the dialog is open. */
export default function AdminFeaturedSearchDialog({
  locale,
  search,
  board,
}: {
  locale: Locale;
  search: AdminFeaturedSearch;
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.search");
  const actions = useTranslation("featured.actions");
  const dialogs = useTranslation("featured.dialogs");
  const fieldRef = useRef<HTMLInputElement>(null);
  const failed = board.failed?.place === "search" ? board.failed : null;

  useEffect(() => {
    if (!search.isOpen) return;
    const frame = requestAnimationFrame(() => fieldRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [search.isOpen]);

  function close() {
    // The dialog also reports the close that the page itself asked for.
    if (!search.isOpen) return;
    board.dismiss();
    search.close();
  }

  function type(text: string) {
    board.dismiss();
    search.type(text);
  }

  function retry() {
    // "Try again" goes away, so the focus moves first.
    fieldRef.current?.focus();
    search.retry();
  }

  return (
    <DialogShell
      open={search.isOpen}
      onOpenChange={(next) => {
        if (!next) close();
      }}
      mode="choices"
      size="wide"
      title={t.title}
      cancelLabel={dialogs.close}
      closeLabel={dialogs.close}
      busy={board.pending?.place === "search"}
      error={failed ? featuredActionFailure(actions[failed.decision].failed, failed.product) : null}
    >
      {search.isOpen && (
        <div className="flex min-w-0 flex-col gap-4">
          <div role="search" className="min-w-0">
            <SearchInput
              ref={fieldRef}
              label={t.label}
              autoComplete="off"
              maxLength={PRODUCT_SEARCH_MAX_LENGTH}
              value={search.text}
              onChange={(event) => type(event.target.value)}
            />
          </div>
          <AdminFeaturedSearchStatus
            locale={locale}
            search={search}
            done={board.searchDone}
            onRetry={retry}
          />
          {search.found && search.found.data.length > 0 && (
            <AdminFeaturedResults locale={locale} results={search.found.data} search={search} board={board} />
          )}
        </div>
      )}
    </DialogShell>
  );
}
