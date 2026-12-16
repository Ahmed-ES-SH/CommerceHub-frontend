"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch, type FieldErrors } from "react-hook-form";
import { createStoreSchemaMessages } from "@/app/helpers/dashboard/createStoreValidation";
import { saveBarState } from "@/app/helpers/dashboard/saveBarState";
import { updateVendorStore, type SavedVendorStore } from "@/app/helpers/dashboard/updateVendorStore";
import useVendorSettingsImage from "@/app/hooks/dashboard/useVendorSettingsImage";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import type { VendorStoreSettings } from "@/app/lib/dashboard/vendorTypes";
import { vendorSettingsSchema, type VendorSettingsValues } from "@/app/lib/dashboard/vendorSettingsSchema";
import { getSessionSnapshot, setSessionStore } from "@/app/lib/global/mockSession";

/*
  The details form of Store settings (build notes 8). The form starts from
  the saved store and compares against it. "All changes saved" needs a save
  first; until then the bar says that nothing changed. A failed save keeps
  every typed value and says so; a store the server found suspended turns the
  page read-only.
*/
export default function useVendorSettingsForm(settings: VendorStoreSettings, scenario: string) {
  const t = useTranslation("storeSettings");
  const createTexts = useTranslation("createStore");
  const toast = useToast();
  const [saved, setSaved] = useState<SavedVendorStore>({
    name: settings.name,
    description: settings.description,
    hero_image: settings.hero_image,
    logo: settings.logo,
  });
  const [savedOnce, setSavedOnce] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [suspendedByServer, setSuspendedByServer] = useState(false);
  const schema = useMemo(() => vendorSettingsSchema(createStoreSchemaMessages(createTexts)), [createTexts]);
  const form = useForm<VendorSettingsValues>({
    resolver: zodResolver(schema),
    defaultValues: formValues(saved),
    mode: "onChange",
  });
  const [name, description] = useWatch({ control: form.control, name: ["name", "description"] });
  const photo = useVendorSettingsImage(form, "photo", saved.hero_image?.url ?? null);
  const logo = useVendorSettingsImage(form, "logo", saved.logo?.urls ?? null);
  const dirty = form.formState.isDirty;
  const { dialog: unsavedDialog } = useUnsavedChanges(dirty);

  function showSaved(store: SavedVendorStore) {
    photo.dropFile();
    logo.dropFile();
    form.reset(formValues(store));
  }

  function discard() {
    showSaved(saved);
    setFailure(null);
  }

  // The form focuses the text fields itself; the image pickers are not its own inputs.
  function focusWrongImage(wrong: FieldErrors<VendorSettingsValues>) {
    if (wrong.name || wrong.description) return;
    const image = wrong.photo ? photo : logo;
    image.inputRef.current?.focus();
  }

  // The header and the account menu read the store's name from the session.
  function keepSessionName(next: string) {
    const session = getSessionSnapshot();
    if (session.status === "signedIn" && session.me.store) {
      setSessionStore({ ...session.me.store, name: next });
    }
  }

  async function save(values: VendorSettingsValues) {
    setBusy(true);
    setFailure(null);
    try {
      const answer = await updateVendorStore(
        {
          name: values.name,
          description: values.description,
          photo: { file: values.photo, remove: values.removePhoto },
          logo: { file: values.logo, remove: values.removeLogo },
        },
        saved,
        scenario,
      );
      if (!answer.ok) {
        if (answer.code === "STORE_SUSPENDED") setSuspendedByServer(true);
        setFailure(answer.code === "STORE_SUSPENDED" ? t.bar.suspended : t.bar.failed);
        return;
      }
      setSaved(answer.data);
      setSavedOnce(true);
      showSaved(answer.data);
      keepSessionName(answer.data.name);
      toast.showToast(t.bar.savedToast, null);
    } finally {
      setBusy(false);
    }
  }

  return {
    form,
    saved,
    name,
    description,
    photo,
    logo,
    barState: saveBarState(dirty, savedOnce),
    busy,
    failure,
    suspendedByServer,
    unsavedDialog,
    discard,
    submit: form.handleSubmit(save, focusWrongImage),
  };
}

/** The values of a form without changes: the saved texts, and no image picked or removed. */
function formValues(store: SavedVendorStore): VendorSettingsValues {
  return {
    name: store.name,
    description: store.description,
    photo: null,
    removePhoto: false,
    logo: null,
    removeLogo: false,
  };
}

export type VendorSettingsFormState = ReturnType<typeof useVendorSettingsForm>;
