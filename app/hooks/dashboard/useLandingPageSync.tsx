"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { leaveForCreateStore } from "@/app/helpers/dashboard/deleteVendorStore";
import { publishLandingDraft, saveLandingDraft } from "@/app/helpers/dashboard/landingPageRequests";
import { openLandingDraft } from "@/app/helpers/dashboard/openLandingDraft";
import { reloadStalePage } from "@/app/helpers/dashboard/reloadStalePage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DraftTransport } from "@/app/lib/dashboard/landingDraft";
import type { DraftSection, LandingPage } from "@/app/lib/dashboard/landingPage";
import type { Locale } from "@/app/lib/global/locales";
import { announceSessionChange, refreshSession } from "@/app/lib/global/sessionStore";

function draftTransport(storeId: number, locale: Locale): DraftTransport {
  const target = (draftVersionSeen: number) => ({ storeId, draftVersionSeen, locale });
  return {
    save: (sections, versionSeen) => saveLandingDraft(target(versionSeen), sections),
    publish: (versionSeen) => publishLandingDraft(target(versionSeen)),
  };
}

/*
  Connects the builder to its draft, which lives outside React and saves
  itself (helpers/dashboard/landingDraftSync.ts). Only the builder on screen
  sends: hiding or leaving it detaches it. It also answers the refusals that
  reach past the builder.
*/
export function useLandingPageSync(page: LandingPage, { locale, writable }: { locale: Locale; writable: boolean }) {
  const staleMessage = useTranslation("landingPage.notices").stale;
  const router = useRouter();
  const [transport] = useState(() => draftTransport(page.storeId, locale));
  const [sync] = useState(() => openLandingDraft({ storeId: page.storeId, writable }, page, transport));
  const [owner] = useState(() => ({}));
  const view = useSyncExternalStore(sync.subscribe, sync.getView, sync.getView);

  useEffect(() => {
    sync.attach(owner, transport);
    return () => sync.detach(owner);
  }, [sync, owner, transport]);

  useEffect(() => {
    if (view.halted === "stale") reloadStalePage(staleMessage);
    if (view.halted === "gone") leaveForCreateStore(locale);
    if (view.halted !== "notWritable") return;
    // The frame's banner and menu learn the store's new status too.
    announceSessionChange();
    void refreshSession();
    router.refresh();
  }, [view.halted, router, staleMessage, locale]);

  return {
    view,
    change: (update: (sections: DraftSection[]) => DraftSection[]) => sync.change(owner, update),
    publish: (onPublished: () => void) => void sync.publish(owner, onPublished),
  };
}
