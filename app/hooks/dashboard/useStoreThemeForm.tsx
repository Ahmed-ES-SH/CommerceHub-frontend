"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { leaveForCreateStore } from "@/app/helpers/dashboard/deleteVendorStore";
import type { StoreThemePage } from "@/app/helpers/dashboard/getStoreTheme";
import { reloadStalePage } from "@/app/helpers/dashboard/reloadStalePage";
import { saveBarState } from "@/app/helpers/dashboard/saveBarState";
import { saveStoreTheme, storeThemeProblemMessage } from "@/app/helpers/dashboard/saveStoreTheme";
import {
  parseStoreColor,
  storeColorCode,
  storeWithLook,
  type StoreLook,
} from "@/app/helpers/dashboard/storeLook";
import useFocusRequest from "@/app/hooks/global/useFocusRequest";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import { announceSessionChange, refreshSession } from "@/app/lib/global/sessionStore";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";

/** The reason a save found the store suspended; it takes the focus when the buttons go away. */
export const storeThemeSuspendedId = "store-theme-suspended";

/*
  The choices of Store theme (build notes 19). The field keeps what the seller
  types, and the previews keep the last code that is a color, so a half-typed
  code never blanks them. A failed save keeps both choices; a store the server
  found suspended turns the page read-only.
*/
export default function useStoreThemeForm(page: StoreThemePage) {
  const t = useTranslation("storeTheme");
  const createTexts = useTranslation("createStore");
  const locale = useLocale();
  const router = useRouter();
  const { showToast } = useToast();
  const requestFocus = useFocusRequest();
  const colorRef = useRef<HTMLInputElement>(null);
  const [saved, setSaved] = useState(page.look);
  const [savedOnce, setSavedOnce] = useState(false);
  const [look, setLook] = useState(page.look);
  const [colorText, setColorText] = useState(storeColorCode(page.look.color));
  const [colorChecked, setColorChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<{ message: string; readOnly: boolean } | null>(null);

  const colorValid = parseStoreColor(colorText) !== null;
  const dirty = !colorValid || look.color !== saved.color || look.face !== saved.face;
  const suspended = page.store.status === "suspended" || failure?.readOnly === true;
  const { dialog: unsavedDialog } = useUnsavedChanges(dirty && !suspended, { description: t.leave });

  function typeColor(text: string) {
    setColorText(text);
    setFailure(null);
    const color = parseStoreColor(text);
    if (!color) return;
    setLook((current) => ({ ...current, color }));
    setColorChecked(false);
  }

  function changeFace(face: StoreFaceId) {
    setLook((current) => ({ ...current, face }));
    setFailure(null);
  }

  function showSavedLook(next: StoreLook) {
    setLook(next);
    setColorText(storeColorCode(next.color));
    setColorChecked(false);
  }

  function discard() {
    showSavedLook(saved);
    setFailure(null);
  }

  async function save() {
    setBusy(true);
    setFailure(null);
    const outcome = await saveStoreTheme(page.storeId, look, locale);
    // The page is being left, so the button stays busy.
    if (outcome.kind === "gone") return leaveForCreateStore(locale);
    if (outcome.kind === "stale") return reloadStalePage(t.bar.stale);
    setBusy(false);
    if (outcome.kind === "saved") {
      setSaved(outcome.look);
      setSavedOnce(true);
      showSavedLook(outcome.look);
      showToast(t.bar.savedToast, null);
      // Pages the router keeps, this one too, show the look from before.
      router.refresh();
      return;
    }
    const texts = { bar: t.bar, retry: createTexts.actions };
    const readOnly = outcome.kind === "notWritable";
    setFailure({ message: storeThemeProblemMessage(outcome, texts, locale), readOnly });
    if (readOnly) showReadOnly();
  }

  /* A read-only page shows what shoppers see, not a choice that can't be saved. */
  function showReadOnly() {
    showSavedLook(saved);
    requestFocus([storeThemeSuspendedId]);
    // The frame and the other tabs hear that the store is suspended.
    announceSessionChange();
    refreshSession();
    router.refresh();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || suspended || !dirty) return;
    if (!colorValid) {
      setColorChecked(true);
      colorRef.current?.focus();
      return;
    }
    void save();
  }

  return {
    look,
    /** The store as the previews show it. */
    store: storeWithLook(page.store, look),
    colorText,
    colorRef,
    colorValid,
    colorWrong: colorChecked && !colorValid,
    barState: saveBarState(dirty, savedOnce),
    busy,
    failure,
    suspended,
    unsavedDialog,
    typeColor,
    pickColor: (color: string) => typeColor(storeColorCode(color)),
    checkColor: () => setColorChecked(true),
    changeFace,
    discard,
    submit,
  };
}

export type StoreThemeFormState = ReturnType<typeof useStoreThemeForm>;
