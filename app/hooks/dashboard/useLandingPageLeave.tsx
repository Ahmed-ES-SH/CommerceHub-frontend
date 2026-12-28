"use client";

import type { LandingPageBarState } from "@/app/helpers/dashboard/landingPageBar";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";

/*
  The question before leaving with changes the server doesn't have (build
  notes 19), and why it doesn't have them. It also asks in the moment between
  a change and its save, so a quick click on a link loses nothing unseen.
*/
export function useLandingPageLeave(unsaved: boolean, bar: LandingPageBarState) {
  const t = useTranslation("landingPage.leave");
  const names = useTranslation("landingPage.types");

  function reason(): string {
    if ((bar.kind === "problems" || bar.kind === "refused") && bar.section) {
      return formatMessage(t.problem, { section: names[bar.section.type].name });
    }
    if (bar.kind === "refused") return t.refused;
    return bar.kind === "draftNotSaved" ? t.failed : t.saving;
  }

  return useUnsavedChanges(unsaved, { title: t.title, description: reason() }).dialog;
}
