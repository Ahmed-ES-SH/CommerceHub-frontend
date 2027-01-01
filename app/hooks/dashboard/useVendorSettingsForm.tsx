"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch, type FieldErrors } from "react-hook-form";
import { flushSync } from "react-dom";
import { createStoreSchemaMessages } from "@/app/helpers/dashboard/createStoreValidation";
import { leaveForCreateStore } from "@/app/helpers/dashboard/deleteVendorStore";
import { reloadStalePage } from "@/app/helpers/dashboard/reloadStalePage";
import { saveBarState } from "@/app/helpers/dashboard/saveBarState";
import { nameAndDescriptionChanges, savedStoreOf, type SavedStore } from "@/app/helpers/dashboard/savedStore";
import {
  saveFailureMessage,
  updateVendorStore,
  type SaveOutcome,
  type SaveStep,
} from "@/app/helpers/dashboard/updateVendorStore";
import useSavedSettings from "@/app/hooks/dashboard/useSavedSettings";
import useStoreImage from "@/app/hooks/dashboard/useStoreImage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import { vendorSettingsSchema, type VendorSettingsValues } from "@/app/lib/dashboard/vendorSettingsSchema";
import type { ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";
import { routes } from "@/app/lib/global/routes";
import { announceSessionChange, refreshSession } from "@/app/lib/global/sessionStore";

/*
  The details form of Store settings (build notes 8). It compares what is typed
  with what the server holds. "All changes saved" needs a save first; until
  then the bar says that nothing changed. A save that doesn't go through keeps
  every typed value and says how far it got; a store the server found
  suspended turns the page read-only. A rejected one is fixed on Create store.
*/
export default function useVendorSettingsForm(store: ApiVendorStore, logoFailed: boolean) {
  const t = useTranslation("storeSettings");
  const createTexts = useTranslation("createStore");
  const locale = useLocale();
  const router = useRouter();
  const toast = useToast();
  const schema = useMemo(() => vendorSettingsSchema(createStoreSchemaMessages(createTexts)), [createTexts]);
  const form = useForm<VendorSettingsValues>({
    resolver: zodResolver(schema),
    defaultValues: formValues(savedStoreOf(store)),
    mode: "onChange",
  });
  const { saved, keepAnswer } = useSavedSettings(form, store);
  const [name, description, logoFile, removeLogo] = useWatch({
    control: form.control,
    name: ["name", "description", "logo", "removeLogo"],
  });
  const logo = useStoreImage({
    savedUrl: saved.logoUrl,
    file: logoFile,
    removed: removeLogo,
    error: form.formState.errors.logo?.message,
    onFile: (next) => form.setValue("logo", next, { shouldDirty: true, shouldValidate: true }),
    onRemoved: (next) => form.setValue("removeLogo", next, { shouldDirty: true }),
  });
  const [busy, setBusy] = useState(false);
  const [savedOnce, setSavedOnce] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  /** The store as drawn when a save found it suspended; a later load says for itself. */
  const [refusedOn, setRefusedOn] = useState<ApiVendorStore | null>(null);
  /** Create store said its logo did not upload, and none has been saved since. */
  const [logoAsked, setLogoAsked] = useState(logoFailed);
  /** A second press that arrives before the button is drawn as busy. */
  const underway = useRef(false);

  const status = refusedOn === store ? "suspended" : store.status;
  const readOnly = status === "suspended" || status === "rejected";
  const logoChanged = logoFile !== null || (removeLogo && saved.logoUrl !== null);
  const dirty = logoChanged || nameAndDescriptionChanges({ name, description }, saved) !== null;
  // Nothing typed on a read-only page can be saved, so leaving it loses nothing.
  const { dialog: unsavedDialog } = useUnsavedChanges(dirty && !readOnly);

  // The message goes, and a reload of this address doesn't bring it back.
  function forgetFailedLogo() {
    setLogoAsked(false);
    // The answer may arrive after the seller left for another page.
    const settings = routes.vendor.settings(locale);
    if (window.location.pathname === settings) window.history.replaceState(null, "", settings);
  }

  function keepSaved(answer: ApiVendorStore, step: SaveStep) {
    keepAnswer(answer);
    if (step !== "logo") return;
    logo.dropFile();
    form.setValue("logo", null);
    form.setValue("removeLogo", false);
    if (answer.logo) forgetFailedLogo();
  }

  /* The frame, the account menu and the other tabs hear about it, and the page loads again. */
  function loadAgain(outcome: SaveOutcome) {
    announceSessionChange();
    refreshSession();
    // Without an answer a load could fail and take the form with it. The frame loads the page
    // again once the session hears of the change (VendorStoreWatch).
    if (outcome.kind !== "notSaved" || outcome.problem.kind !== "lost") router.refresh();
  }

  async function save(values: VendorSettingsValues) {
    if (underway.current) return;
    underway.current = true;
    setBusy(true);
    setFailure(null);
    let savedSomething = false;
    const outcome = await updateVendorStore({
      edits: values,
      saved,
      locale,
      onSaved: (answer, step) => {
        savedSomething = true;
        keepSaved(answer, step);
      },
    });
    // The page is being left, so the button stays busy.
    if (outcome.kind === "gone") return leaveForCreateStore(locale);
    if (outcome.kind === "stale") return reloadStalePage(t.bar.stale);
    underway.current = false;
    // The logo's picker is off during a save: draw it on again before it takes the focus.
    flushSync(() => setBusy(false));
    if (savedSomething || outcome.kind === "notWritable") loadAgain(outcome);
    report(outcome);
  }

  /* What the page says of a save that left the seller on it. */
  function report(outcome: Exclude<SaveOutcome, { kind: "gone" | "stale" }>) {
    if (outcome.kind === "saved") {
      setSavedOnce(true);
      toast.showToast(t.bar.savedToast, null);
      return;
    }
    if (outcome.kind === "notWritable") setRefusedOn(store);
    const texts = { bar: t.bar, retry: createTexts.actions, demo: t.logo.demo };
    setFailure(saveFailureMessage(outcome, texts, locale));
    if (outcome.kind === "notSaved" && outcome.problem.kind === "image") {
      form.setError("logo", { message: createTexts.fields.logoRefused });
      logo.inputRef.current?.focus();
    }
  }

  function discard() {
    logo.dropFile();
    form.reset(formValues(saved));
    setFailure(null);
  }

  // The form focuses the text fields itself; the logo picker is not one of its own inputs.
  function focusWrongLogo(wrong: FieldErrors<VendorSettingsValues>) {
    if (!wrong.name && !wrong.description) logo.inputRef.current?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void form.handleSubmit(save, focusWrongLogo)();
  }

  return {
    form,
    saved,
    name,
    description,
    logo,
    status,
    readOnly,
    barState: saveBarState(dirty, savedOnce),
    busy,
    failure,
    logoMissing: logoAsked && !saved.logoUrl && !readOnly,
    unsavedDialog,
    discard,
    submit,
  };
}

/** The values of a form without changes: the saved texts, and no logo picked or removed. */
function formValues({ name, description }: SavedStore): VendorSettingsValues {
  return { name, description, logo: null, removeLogo: false };
}

export type VendorSettingsFormState = ReturnType<typeof useVendorSettingsForm>;
