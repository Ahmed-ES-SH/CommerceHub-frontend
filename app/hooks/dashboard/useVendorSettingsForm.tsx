"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { createStoreSchemaMessages } from "@/app/helpers/dashboard/createStoreValidation";
import { updateVendorStore, type SavedVendorStore } from "@/app/helpers/dashboard/updateVendorStore";
import { useCreateStoreLogoPreview } from "@/app/hooks/dashboard/useCreateStoreLogoPreview";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import type { VendorStoreSettings } from "@/app/lib/dashboard/vendorTypes";
import { vendorSettingsSchema, type VendorSettingsValues } from "@/app/lib/dashboard/vendorSettingsSchema";
import { getSessionSnapshot, setSessionStore } from "@/app/lib/global/mockSession";

/*
  The details form of Store settings (build notes 8). The form starts from
  the saved store and compares against it, so "All changes saved" is true
  exactly when nothing differs. A failed save keeps every typed value and
  says so; a store the server found suspended turns the page read-only.
*/
export default function useVendorSettingsForm(settings: VendorStoreSettings, scenario: string) {
  const t = useTranslation("storeSettings");
  const createTexts = useTranslation("createStore");
  const toast = useToast();
  const [saved, setSaved] = useState<SavedVendorStore>({
    name: settings.name,
    description: settings.description,
    logo: settings.logo,
  });
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [suspendedByServer, setSuspendedByServer] = useState(false);
  const logoPreview = useCreateStoreLogoPreview();
  const schema = useMemo(() => vendorSettingsSchema(createStoreSchemaMessages(createTexts)), [createTexts]);
  const form = useForm<VendorSettingsValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: saved.name, description: saved.description, logo: null, removeLogo: false },
    mode: "onChange",
  });
  const [name, description, logo, removeLogo] = useWatch({
    control: form.control,
    name: ["name", "description", "logo", "removeLogo"],
  });
  const dirty = form.formState.isDirty;
  const { dialog: unsavedDialog } = useUnsavedChanges(dirty);

  const shownLogoUrl = removeLogo ? null : (logoPreview.logoUrl ?? saved.logo?.urls ?? null);

  function pickLogo(file: File | null) {
    logoPreview.updateLogoPreview(file);
    form.setValue("logo", file, { shouldDirty: true, shouldValidate: true });
    form.setValue("removeLogo", false, { shouldDirty: true });
  }

  function removeLogoNow() {
    logoPreview.updateLogoPreview(null);
    form.setValue("logo", null, { shouldDirty: true, shouldValidate: true });
    // Only a saved logo can be removed; a picked one is just dropped.
    form.setValue("removeLogo", saved.logo !== null, { shouldDirty: true });
  }

  function discard() {
    logoPreview.updateLogoPreview(null);
    form.reset({ name: saved.name, description: saved.description, logo: null, removeLogo: false });
    setFailure(null);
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
          logoFile: values.logo,
          removeLogo: values.removeLogo,
        },
        saved.logo,
        scenario,
      );
      if (!answer.ok) {
        if (answer.code === "STORE_SUSPENDED") setSuspendedByServer(true);
        setFailure(answer.code === "STORE_SUSPENDED" ? t.bar.suspended : t.bar.failed);
        return;
      }
      setSaved(answer.data);
      logoPreview.updateLogoPreview(null);
      form.reset({ name: answer.data.name, description: answer.data.description, logo: null, removeLogo: false });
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
    logo,
    removeLogo,
    shownLogoUrl,
    dirty,
    busy,
    failure,
    suspendedByServer,
    unsavedDialog,
    pickLogo,
    removeLogoNow,
    discard,
    submit: form.handleSubmit(save),
  };
}

export type VendorSettingsFormState = ReturnType<typeof useVendorSettingsForm>;
