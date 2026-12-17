"use client";

import { useState } from "react";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import {
  MAX_LANDING_SECTIONS,
  type DraftSection,
  type LandingPageFocus,
} from "@/app/lib/dashboard/landingPage";

type RemovedSection = { section: DraftSection; index: number; afterId: string | null };

/*
  Removing a section and taking it back: the confirmation, the strip that
  offers Undo, and where the focus lands after the section goes or returns.
  Undo is not possible once the page is full again, so the strip goes too.
*/
export function useLandingPageRemoval({
  sections,
  remove,
  insert,
  announce,
  requestFocus,
  showSection,
  showList,
}: {
  sections: DraftSection[];
  remove: (id: string) => string | null;
  insert: (section: DraftSection, place: number) => string;
  announce: (text: string) => void;
  requestFocus: (target: LandingPageFocus) => void;
  showSection: (id: string) => void;
  /** Shows the list pane, where the row or the add button is. */
  showList: () => void;
}) {
  const t = useTranslation("landingPage");
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [removed, setRemoved] = useState<RemovedSection | null>(null);

  const removing = sections.find((section) => section.id === removingId) ?? null;
  const removedName =
    removed && sections.length < MAX_LANDING_SECTIONS
      ? t.types[removed.section.type].name
      : null;

  function ask(id: string) {
    setRemovingId(id);
  }

  function cancel() {
    setRemovingId(null);
    requestFocus({ kind: "remove" });
  }

  function confirm() {
    if (!removing) return;
    const index = sections.findIndex((section) => section.id === removing.id);
    const next = remove(removing.id);
    setRemovingId(null);
    setRemoved({ section: removing, index, afterId: next });
    showList();
    if (next) showSection(next);
    requestFocus(next ? { kind: "row", id: next } : { kind: "add" });
    announce(formatMessage(t.sections.removedOne, { name: t.types[removing.type].name }));
  }

  function undo() {
    if (!removed) return;
    const id = insert(removed.section, removed.index);
    setRemoved(null);
    showSection(id);
    requestFocus({ kind: "row", id });
  }

  function dismiss() {
    const after = removed?.afterId ?? null;
    setRemoved(null);
    requestFocus(after ? { kind: "row", id: after } : { kind: "add" });
  }

  function clear() {
    setRemoved(null);
  }

  return { removing, removedName, ask, cancel, confirm, undo, dismiss, clear };
}
