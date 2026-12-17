"use client";

import { useState } from "react";
import type { PreviewScroll } from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePreviewFrame";

export type LandingPagePane = "list" | "section";
export type LandingPageView = "edit" | "preview";

/*
  Where the builder stands on narrow screens and how the preview scrolls.
  Below 90rem the list and the form share one pane; below xl the edit and
  preview views share it too. The preview scrolls to the chosen section.
*/
export function useLandingPagePanes() {
  const [view, setView] = useState<LandingPageView>("edit");
  const [pane, setPane] = useState<LandingPagePane>("list");
  const [scrollTo, setScrollTo] = useState<PreviewScroll | null>(null);

  /** The preview scrolls to the section that was just chosen or added. */
  function showSection(id: string) {
    setScrollTo((current) => ({ id, at: (current?.at ?? 0) + 1 }));
  }

  return { view, setView, pane, setPane, scrollTo, showSection };
}
