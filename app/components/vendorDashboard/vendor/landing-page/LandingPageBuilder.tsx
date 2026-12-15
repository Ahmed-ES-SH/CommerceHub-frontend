"use client";

import { useState } from "react";
import PillButton from "@/app/components/global/PillButton";
import LandingPageBar from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageBar";
import LandingPagePreview from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePreview";
import type { PreviewScroll } from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePreviewFrame";
import LandingPageRemoveDialog from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageRemoveDialog";
import LandingPageSectionList from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionList";
import LandingPageSectionPanel from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionPanel";
import LandingPageSectionPicker from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionPicker";
import { focusLandingPageTarget, publishButtonId } from "@/app/helpers/dashboard/landingPageFocus";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useLandingPageDraft } from "@/app/hooks/dashboard/useLandingPageDraft";
import { useLandingPageLeave } from "@/app/hooks/dashboard/useLandingPageLeave";
import { useLandingPagePublishing } from "@/app/hooks/dashboard/useLandingPagePublishing";
import { useLandingPageStart } from "@/app/hooks/dashboard/useLandingPageStart";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { LandingPage } from "@/app/lib/dashboard/landingPage";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { StoreStatus } from "@/app/lib/global/orderTypes";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";
import { cn } from "@/app/lib/global/utils";

/*
  The landing page builder (build notes 19): the draft's sections and the
  form of the selected one on the left, and the storefront's own sections as
  a preview on the right. The bar above them publishes the draft, which
  saves itself. A suspended store is read-only and has no bar.
*/
export default function LandingPageBuilder({
  locale,
  page,
  pageData,
  status,
}: {
  locale: Locale;
  page: LandingPage;
  pageData: StorePageData;
  status: StoreStatus;
}) {
  const t = useTranslation("landingPage");
  const draft = useLandingPageDraft(page.sections);
  const requestFocus = useFocusRequest(focusLandingPageTarget);
  const [view, setView] = useState<"edit" | "preview">("edit");
  const [pane, setPane] = useState<"list" | "section">("list");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [scrollTo, setScrollTo] = useState<PreviewScroll | null>(null);
  const toast = useToast();

  const suspended = status === "suspended";
  const storeOpen = status === "active";
  const publishing = useLandingPagePublishing({
    page,
    sections: draft.sections,
    onPublished: announcePublished,
  });
  const leaveDialog = useLandingPageLeave(publishing);

  const selected = draft.sections.find((section) => section.id === draft.selectedId) ?? null;
  const removing = draft.sections.find((section) => section.id === removingId) ?? null;
  const removingPublished =
    storeOpen && removing !== null && !!publishing.published?.section_ids.includes(removing.id);

  useLandingPageStart({
    onSection: openAtStart,
    // A section of this type that the draft already has is opened, not doubled.
    onAdd: (type) =>
      openAtStart(draft.sections.find((section) => section.type === type)?.id) ||
      (!suspended && addSection(type)),
    onFirst: draft.selectFirst,
  });

  function announcePublished() {
    if (storeOpen) {
      const href = routes.store(locale, page.store.slug);
      toast.showToast(t.bar.toast, { label: t.bar.viewStore, href });
    } else {
      toast.showToast(t.bar.toastWaiting, null);
    }
    // The button goes once nothing is left to publish; its focus moves to the title.
    if (document.activeElement?.id === publishButtonId) requestFocus({ kind: "bar" });
  }

  /** The preview scrolls to the section that was just chosen or added. */
  function showSection(id: string) {
    setScrollTo((current) => ({ id, at: (current?.at ?? 0) + 1 }));
  }

  // On a phone a section opens alone; on a desktop the list stays beside it.
  function openSection(id: string) {
    draft.select(id);
    setPane("section");
    showSection(id);
  }

  /** Opens the section that the address asked for; answers whether the draft has it. */
  function openAtStart(id: string | undefined): boolean {
    if (!id || !draft.sections.some((section) => section.id === id)) return false;
    openSection(id);
    requestFocus({ kind: "panel", id });
    return true;
  }

  /** Answers whether the page had room for it. */
  function addSection(type: StoreSectionType): boolean {
    const id = draft.add(type);
    setPickerOpen(false);
    if (!id) return false;
    setPane("section");
    showSection(id);
    requestFocus({ kind: "panel", id });
    return true;
  }

  function confirmRemove() {
    if (!removing) return;
    const next = draft.remove(removing.id);
    setRemovingId(null);
    // A phone goes back to the list, where the next section's row takes the focus.
    setPane("list");
    if (next) showSection(next);
    requestFocus(next ? { kind: "row", id: next } : { kind: "add" });
  }

  const listHidden = view === "preview" || pane === "section";
  const panelHidden = view === "preview" || pane === "list";

  return (
    <div className="flex flex-col gap-5 max-xl:flex-1">
      {!suspended && (
        <LandingPageBar
          state={publishing.bar}
          facts={{
            saving: publishing.unsaved,
            savedAt: publishing.savedAt,
            publishedAt: publishing.published?.at ?? null,
            storeOpen,
          }}
          onPublish={publishing.publish}
        />
      )}
      <div className="flex gap-2 xl:hidden">
        <PillButton
          variant="line"
          aria-pressed={view === "edit"}
          onClick={() => setView("edit")}
          className={cn("min-h-11 flex-1", view === "edit" && "bg-night-ink text-canvas-white")}
        >
          {t.mobile.edit}
        </PillButton>
        <PillButton
          variant="line"
          aria-pressed={view === "preview"}
          onClick={() => setView("preview")}
          className={cn(
            "min-h-11 flex-1",
            view === "preview" && "bg-night-ink text-canvas-white",
          )}
        >
          {t.mobile.preview}
        </PillButton>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[440px_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-6">
          <div className={cn("min-w-0", listHidden && "max-xl:hidden")}>
            <LandingPageSectionList
              sections={draft.sections}
              selectedId={draft.selectedId}
              isWrong={(section) => draft.problemsShown(section).length > 0}
              disabled={suspended}
              onSelect={openSection}
              onAdd={() => setPickerOpen(true)}
              onMove={draft.move}
              onRequestFocus={requestFocus}
            />
          </div>
          {selected && (
            <div className={cn("min-w-0", panelHidden && "max-xl:hidden")}>
              <LandingPageSectionPanel
                section={selected}
                problems={draft.problemsShown(selected)}
                page={page}
                pageData={pageData}
                disabled={suspended}
                onPropsChange={(props) => draft.updateProps(selected.id, props)}
                onQuestionsArrange={(places) => draft.arrangeQuestions(selected.id, places)}
                onLeaveField={(field) => draft.leaveField(selected.id, field)}
                onRemove={() => setRemovingId(selected.id)}
                onBack={() => {
                  // On a phone this is how a seller leaves a section's form.
                  draft.leaveSection(selected.id);
                  setPane("list");
                  requestFocus({ kind: "row", id: selected.id });
                }}
              />
            </div>
          )}
        </div>

        <div className={cn("min-w-0", view === "edit" && "max-xl:hidden")}>
          <LandingPagePreview
            store={page.store}
            locale={locale}
            pageData={pageData}
            sections={draft.sections}
            selectedId={draft.selectedId}
            scrollTo={scrollTo}
            onSelect={openSection}
          />
        </div>
      </div>

      <LandingPageSectionPicker
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        onAdd={addSection}
      />
      <LandingPageRemoveDialog
        section={removing}
        published={removingPublished}
        onClose={() => {
          setRemovingId(null);
          requestFocus({ kind: "remove" });
        }}
        onConfirm={confirmRemove}
      />
      {leaveDialog}
    </div>
  );
}
