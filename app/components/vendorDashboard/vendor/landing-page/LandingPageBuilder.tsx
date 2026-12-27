"use client";

import { useRef, useState } from "react";
import LandingPageBar from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageBar";
import LandingPageNotice from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageNotice";
import LandingPagePreview from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePreview";
import LandingPageRemoveDialog from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageRemoveDialog";
import LandingPageSectionList from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionList";
import LandingPageSectionPanel from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionPanel";
import LandingPageSectionPicker from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionPicker";
import LandingPageViewPills from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageViewPills";
import { canPublish, draftProblems, landingPageBarState } from "@/app/helpers/dashboard/landingPageBar";
import { focusLandingPageTarget, publishButtonId } from "@/app/helpers/dashboard/landingPageFocus";
import { ownHeroPhoto } from "@/app/helpers/global/ownHeroPhoto";
import { useAnnouncement } from "@/app/hooks/dashboard/useAnnouncement";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useLandingPageDraft } from "@/app/hooks/dashboard/useLandingPageDraft";
import { useLandingPageHeight } from "@/app/hooks/dashboard/useLandingPageHeight";
import { useLandingPageLeave } from "@/app/hooks/dashboard/useLandingPageLeave";
import { useLandingPagePanes } from "@/app/hooks/dashboard/useLandingPagePanes";
import { useLandingPageRemoval } from "@/app/hooks/dashboard/useLandingPageRemoval";
import { useLandingPageStart } from "@/app/hooks/dashboard/useLandingPageStart";
import { useLandingPageSync } from "@/app/hooks/dashboard/useLandingPageSync";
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
  The store page builder (build notes 19): the draft's sections, the form of
  the selected one, and the storefront's own sections as a preview. From
  1440px the three stand side by side; from 1280px the list and the form
  share one pane and the preview keeps the other; below that the Edit and
  Preview pills show one at a time. The bar above publishes the draft, which
  saves itself. A suspended store is read-only and has no bar, and so is a
  page that can't be saved any more, which says why in the bar's place.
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
  const suspended = status === "suspended";
  const storeOpen = status === "active";
  const { view, change, publish } = useLandingPageSync(page, { locale, writable: !suspended });
  const { sections, halted, published } = view;
  const readOnly = suspended || halted !== null;
  const draft = useLandingPageDraft(sections, change);
  const panes = useLandingPagePanes();
  const requestFocus = useFocusRequest(focusLandingPageTarget);
  const [pickerOpen, setPickerOpen] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const { announcement, announce } = useAnnouncement();
  const toast = useToast();
  useLandingPageHeight(gridRef);

  const removal = useLandingPageRemoval({
    sections,
    remove: draft.remove,
    insert: draft.insert,
    announce,
    requestFocus,
    showSection: panes.showSection,
    showList: () => panes.setPane("list"),
  });
  const problems = draftProblems(sections);
  const bar = landingPageBarState(view, problems);
  // Nothing on a read-only page can be saved, so leaving it loses nothing more.
  const leaveDialog = useLandingPageLeave(view.unsaved && !readOnly, bar);
  const heroPhoto = ownHeroPhoto(page.store);

  const selected = sections.find((section) => section.id === draft.selectedId) ?? null;
  const refusedFields = (id: string) =>
    view.refused.filter((place) => place.sectionId === id).map((place) => place.field);
  const removing = readOnly ? null : removal.removing;
  const removingPublished =
    storeOpen && removing !== null && !!published?.sections.some((section) => section.id === removing.id);

  useLandingPageStart({
    onSection: openAtStart,
    onAdd: addAtStart,
    onFirst: draft.selectFirst,
  });

  function announcePublished() {
    removal.clear();
    if (storeOpen) {
      const href = routes.store(locale, page.store.slug);
      toast.showToast(t.bar.toast, { label: t.bar.viewStore, href });
    } else {
      toast.showToast(t.bar.toastWaiting, null);
    }
    // The button goes once nothing is left to publish; its focus moves to the title.
    if (document.activeElement?.id === publishButtonId) requestFocus({ kind: "bar" });
  }

  function selectSection(id: string) {
    draft.select(id);
    panes.setPane("section");
    panes.showSection(id);
  }

  function openSection(id: string) {
    selectSection(id);
    requestFocus({ kind: "panel", id });
  }

  /** The section that the address asked for; answers whether the draft has it. */
  function openAtStart(id: string | undefined): boolean {
    if (!id || !sections.some((section) => section.id === id)) return false;
    selectSection(id);
    return true;
  }

  function createSection(type: StoreSectionType): string | null {
    const id = draft.add(type);
    setPickerOpen(false);
    return id;
  }

  /** Answers whether the page had room for it. */
  function addSection(type: StoreSectionType): boolean {
    const id = createSection(type);
    if (!id) return false;
    openSection(id);
    return true;
  }

  /** A section of this type that the draft already has is opened, not doubled. */
  function addAtStart(type: StoreSectionType): boolean {
    const existing = sections.find((section) => section.type === type);
    if (existing) return openAtStart(existing.id);
    if (readOnly) return false;
    const id = createSection(type);
    if (!id) return false;
    selectSection(id);
    return true;
  }

  function discardChanges() {
    if (!published) return;
    const [first] = published.sections;
    draft.reset(published.sections);
    removal.clear();
    panes.setPane("list");
    if (first) panes.showSection(first.id);
    requestFocus({ kind: "bar" });
  }

  const listHidden = cn(
    panes.pane === "section" && "max-[90rem]:hidden",
    panes.view === "preview" && "max-xl:hidden",
  );
  const panelHidden = cn(
    panes.pane === "list" && "max-[90rem]:hidden",
    panes.view === "preview" && "max-xl:hidden",
  );

  return (
    <div className="flex flex-1 flex-col gap-4 xl:min-h-0">
      {(halted === "conflict" || halted === "notWritable") && <LandingPageNotice halt={halted} />}
      {!readOnly && (
        <LandingPageBar
          state={bar}
          facts={{
            saving: view.unsaved,
            savedAt: view.savedAt,
            publishedAt: published?.at ?? null,
            storeOpen,
          }}
          // Offered for a published page that differs, and disabled while publishing.
          discardable={published !== null && (view.publishing || view.changed)}
          onPublish={() => canPublish(bar) && publish(announcePublished)}
          onDiscard={discardChanges}
        />
      )}
      <LandingPageViewPills view={panes.view} onChange={panes.setView} />

      <div
        ref={gridRef}
        className="grid min-h-0 flex-1 grid-cols-1 gap-4 xl:flex-none xl:grid-rows-[minmax(0,1fr)] xl:grid-cols-[22rem_minmax(0,1fr)] min-[90rem]:grid-cols-[19rem_20rem_minmax(0,1fr)]"
      >
        <div
          className={cn(
            "min-w-0 xl:col-start-1 xl:row-start-1 xl:min-h-[28rem]",
            listHidden,
          )}
        >
          <LandingPageSectionList
            sections={sections}
            selectedId={draft.selectedId}
            isWrong={(section) => draft.problemsShown(section).length > 0 || refusedFields(section.id).length > 0}
            disabled={readOnly}
            photos={pageData.photos}
            heroPhoto={heroPhoto}
            removedName={readOnly ? null : removal.removedName}
            announcement={announcement}
            onAnnounce={announce}
            onSelect={(id) => openSection(id)}
            onAdd={() => setPickerOpen(true)}
            onMove={draft.move}
            onUndoRemove={removal.undo}
            onDismissRemove={removal.dismiss}
            onRequestFocus={requestFocus}
          />
        </div>

        {selected && (
          <div
            className={cn(
              "min-w-0 xl:col-start-1 xl:row-start-1 xl:min-h-[28rem] min-[90rem]:col-start-2",
              panelHidden,
            )}
          >
            <LandingPageSectionPanel
              section={selected}
              problems={draft.problemsShown(selected)}
              refusedFields={refusedFields(selected.id)}
              page={page}
              pageData={pageData}
              disabled={readOnly}
              onPropsChange={(props) => draft.updateProps(selected.id, props)}
              onQuestionsArrange={(places) => draft.arrangeQuestions(selected.id, places)}
              onLeaveField={(field) => draft.leaveField(selected.id, field)}
              onRemove={() => removal.ask(selected.id)}
              onBack={() => {
                // On a narrow screen this is how a seller leaves a section's form.
                draft.leaveSection(selected.id);
                panes.setPane("list");
                requestFocus({ kind: "row", id: selected.id });
              }}
            />
          </div>
        )}

        <div
          className={cn(
            "min-w-0 xl:col-start-2 xl:row-start-1 xl:min-h-[28rem] min-[90rem]:col-start-3",
            panes.view === "edit" && "max-xl:hidden",
          )}
        >
          <LandingPagePreview
            store={page.store}
            locale={locale}
            pageData={pageData}
            sections={sections}
            selectedId={draft.selectedId}
            scrollTo={panes.scrollTo}
            onSelect={(id) => openSection(id)}
          />
        </div>
      </div>

      <LandingPageSectionPicker
        open={pickerOpen && !readOnly}
        onOpenChange={setPickerOpen}
        onAdd={addSection}
      />
      <LandingPageRemoveDialog
        section={removing}
        published={removingPublished}
        onClose={removal.cancel}
        onConfirm={removal.confirm}
      />
      {leaveDialog}
    </div>
  );
}
