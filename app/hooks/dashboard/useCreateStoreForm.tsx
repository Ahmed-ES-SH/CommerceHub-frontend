"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useCreateStoreAddressCheck } from "@/app/hooks/dashboard/useCreateStoreAddressCheck";
import { useCreateStoreSend } from "@/app/hooks/dashboard/useCreateStoreSend";
import useStoreImage from "@/app/hooks/dashboard/useStoreImage";
import {
  createStoreSchemaMessages,
  type CreateStoreField,
  type CreateStoreFieldErrors,
} from "@/app/helpers/dashboard/createStoreValidation";
import {
  hasUnsavedEdits,
  savedStoreOf,
  type RejectedStore,
  type StoreEdits,
} from "@/app/helpers/dashboard/savedStore";
import { followedStoreSlug } from "@/app/helpers/dashboard/storeSlug";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import { createStoreSchema, STORE_NAME_MAX, type CreateStoreValues } from "@/app/lib/dashboard/createStoreSchema";
import { isArabicStoreName } from "@/app/lib/dashboard/createStoreOptions";
import type { ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";

export type CreateStoreMode = "create" | "rejected";
export type CreateStoreSeed = {
  name: string;
  slug: string;
  description: string;
  color: string;
  face: StoreFaceId;
};

/** The order on the page, so the focus goes to the first wrong one. */
const FIELD_ORDER: CreateStoreField[] = ["name", "slug", "description", "logo", "color"];

export function useCreateStoreForm({
  seed,
  rejected,
}: {
  seed: CreateStoreSeed;
  /** The store to fix and resend, or null to open a new one. */
  rejected: RejectedStore | null;
}) {
  const mode: CreateStoreMode = rejected ? "rejected" : "create";
  const locale = useLocale();
  const t = useTranslation("createStore");
  const schema = useMemo(() => createStoreSchema(createStoreSchemaMessages(t)), [t]);
  const { face: seedFace, ...seedValues } = seed;
  const form = useForm<CreateStoreValues>({
    resolver: zodResolver(schema),
    defaultValues: { ...seedValues, logo: null, removeLogo: false },
    mode: "onChange",
  });
  const { errors: schemaErrors, isDirty } = form.formState;
  const [name, slug, description, color, logoFile, removeLogo] = useWatch({
    control: form.control,
    name: ["name", "slug", "description", "color", "logo", "removeLogo"],
  });
  const [face, setFace] = useState<StoreFaceId>(seedFace);
  const [saved, setSaved] = useState(rejected?.saved ?? null);
  const slugTouched = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const slugRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const colorRef = useRef<HTMLInputElement>(null);
  const address = useCreateStoreAddressCheck(mode === "create" ? slug : null);
  const logo = useStoreImage({
    savedUrl: saved?.logoUrl ?? null,
    file: logoFile,
    removed: removeLogo,
    error: schemaErrors.logo?.message,
    onFile: (next) => form.setValue("logo", next, { shouldDirty: true, shouldValidate: true }),
    onRemoved: (next) => form.setValue("removeLogo", next, { shouldDirty: true }),
  });
  const sending = useCreateStoreSend(rejected?.resubmitAvailableAt ?? null);

  const errors: CreateStoreFieldErrors = {
    name: schemaErrors.name?.message,
    slug: schemaErrors.slug?.message,
    description: schemaErrors.description?.message,
    color: schemaErrors.color?.message,
    logo: logo.error,
  };
  // A saved store is compared with what the server holds, which a half-failed send changes.
  const dirty = saved
    ? hasUnsavedEdits({ name, description, color, face, logo: logoFile, removeLogo }, saved)
    : isDirty || face !== seedFace;
  const { dialog: unsavedDialog } = useUnsavedChanges(dirty);

  function changeName(value: string) {
    form.setValue("name", value, { shouldDirty: true, shouldValidate: true });
    if (slugTouched.current || mode !== "create") return;
    const suggested = followedStoreSlug(value);
    // An address that only followed the name is not checked while it is empty:
    // the seller never touched that field, so no rule appears under it.
    form.setValue("slug", suggested, { shouldDirty: true, shouldValidate: suggested !== "" });
    if (suggested === "") form.clearErrors("slug");
  }

  function changeSlug(value: string) {
    slugTouched.current = true;
    form.setValue("slug", value, { shouldDirty: true, shouldValidate: true });
  }

  function changeDescription(value: string) {
    form.setValue("description", value, { shouldDirty: true, shouldValidate: true });
  }

  function changeColor(value: string) {
    form.setValue("color", value, { shouldDirty: true, shouldValidate: true });
  }

  function focusFirstWrong(found: Partial<Record<CreateStoreField, unknown>>) {
    const refs = {
      name: nameRef,
      slug: slugRef,
      description: descriptionRef,
      color: colorRef,
      logo: logo.inputRef,
    };
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) refs[first].current?.focus();
  }

  function showTakenAddress(taken: string, suggestion: string | null) {
    address.reportTaken(taken, suggestion);
    slugRef.current?.focus();
  }

  function showRefusedLogo() {
    form.setError("logo", { message: t.fields.logoRefused });
    logo.inputRef.current?.focus();
  }

  function keepSaved(sent: StoreEdits, store: ApiVendorStore, step: "texts" | "logo") {
    setSaved(savedStoreOf(store));
    // A file picked while the old one was on its way still waits to be saved.
    if (step !== "logo" || form.getValues("logo") !== sent.logo) return;
    logo.dropFile();
    form.setValue("logo", null);
    form.setValue("removeLogo", false);
  }

  function send(values: CreateStoreValues) {
    if (saved) {
      const edits: StoreEdits = { ...values, face };
      const onSaved = (store: ApiVendorStore, step: "texts" | "logo") => keepSaved(edits, store, step);
      return sending.resend({ edits, saved, onSaved }, showRefusedLogo);
    }
    // An address that was sent may be taken by this very store, so the server says.
    if (address.status === "taken" && !sending.mayHaveOpened(values.slug)) {
      slugRef.current?.focus();
      return;
    }
    const theme = { primary_color: values.color, font: face };
    return sending.sendNew(
      { name: values.name, slug: values.slug, description: values.description, theme, logo: values.logo },
      showTakenAddress,
    );
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.pending || sending.locked) return;
    void form.handleSubmit(send, focusFirstWrong)();
  }

  return {
    mode, name, slug, description, color, face, logo, errors, unsavedDialog,
    slugStatus: address.status, slugSuggestion: address.suggestion,
    pending: sending.pending, locked: sending.locked, notice: sending.notice,
    arabicName: isArabicStoreName(name),
    nameCount: formatMessage(t.fields.nameCount, {
      count: formatNumber(name.trim().length, locale), max: formatNumber(STORE_NAME_MAX, locale),
    }),
    nameRef, slugRef, descriptionRef, colorRef,
    changeName, changeSlug, changeDescription, changeColor, changeFace: setFace, submit,
  };
}

export type CreateStoreFormState = ReturnType<typeof useCreateStoreForm>;
