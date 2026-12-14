"use client";

import { useSyncExternalStore } from "react";
import {
  readStoreDraft,
  subscribeStoreDraft,
  type StoreDraft,
} from "@/app/lib/global/storeDraftStore";

/** The server has no browser storage, so the draft is empty until the page runs. */
function getServerDraft(): StoreDraft | null {
  return null;
}

/*
  The store a vendor chose at registration and has not sent yet. The page is
  prepared before it runs, so the draft arrives with the browser.
*/
export function useStoreDraft(): StoreDraft | null {
  return useSyncExternalStore(subscribeStoreDraft, readStoreDraft, getServerDraft);
}
