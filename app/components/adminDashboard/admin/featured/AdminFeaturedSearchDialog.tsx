"use client";

import { useEffect, useRef } from "react";
import AdminFeaturedResults from "@/app/components/adminDashboard/admin/featured/AdminFeaturedResults";
import DialogShell from "@/app/components/global/DialogShell";
import { featuredActionFailure } from "@/app/helpers/dashboard/adminFeaturedView";
import ListSearchField from "@/app/components/global/ListSearchField";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeatured";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* "Feature any product" in a dialog: live search, outcomes and rows. The search lives only while the dialog is open, so a late keystroke can't open it again. */
export default function AdminFeaturedSearchDialog({
  locale,
  q,
  results,
  board,
}: {
  locale: Locale;
  q: string;
  results: AdminFeaturedProduct[] | null;
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.search");
  const actions = useTranslation("featured.actions");
  const dialogs = useTranslation("featured.dialogs");
  const fieldRef = useRef<HTMLDivElement>(null);
  const failed = board.failed?.place === "search" ? board.failed : null;
  const action = failed ? actions[failed.decision] : null;

  useEffect(() => {
    if (!board.searchOpen) return;
    const frame = requestAnimationFrame(() => {
      fieldRef.current?.querySelector<HTMLInputElement>('input[type="search"]')?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [board.searchOpen]);

  function outcome() {
    if (!results) return q ? t.tooShort : "";
    if (results.length === 0) return richMessage(t.none, { term: <bdi>{q}</bdi> });
    return formatPlural(t.matches, results.length, locale);
  }

  return (
    <DialogShell
      open={board.searchOpen}
      onOpenChange={(next) => {
        if (!next) board.closeSearch();
      }}
      mode="choices"
      size="wide"
      title={t.title}
      cancelLabel={dialogs.close}
      closeLabel={dialogs.close}
      busy={board.pending?.place === "search"}
      error={failed && action ? featuredActionFailure(action.failed, failed.product) : null}
    >
      {board.searchOpen && (
        <div className="flex min-w-0 flex-col gap-4">
          <div ref={fieldRef} className="min-w-0">
            <ListSearchField
              action={routes.admin.featured(locale)}
              label={t.label}
              placeholder={t.label}
              className="w-full"
            />
          </div>
          <div
            role="status"
            aria-live="polite"
            className="tnum flex flex-col gap-0.5 text-[0.95rem] font-semibold wrap-anywhere"
          >
            {board.searchDone && <p>{board.searchDone}</p>}
            <p>{outcome()}</p>
          </div>
          {results && results.length > 0 && (
            <AdminFeaturedResults key={q} locale={locale} results={results} board={board} />
          )}
        </div>
      )}
    </DialogShell>
  );
}
