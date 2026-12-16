"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useCreateStoreAddressCheck } from "@/app/hooks/dashboard/useCreateStoreAddressCheck";
import { useCreateStoreImages } from "@/app/hooks/dashboard/useCreateStoreImages";
import { useCreateStoreSend } from "@/app/hooks/dashboard/useCreateStoreSend";
import {
  createStoreSchemaMessages,
  type CreateStoreField,
  type CreateStoreFieldErrors,
} from "@/app/helpers/dashboard/createStoreValidation";
import { followedStoreSlug, nextFreeSlug } from "@/app/helpers/dashboard/storeSlug";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import { createStoreSchema, STORE_NAME_MAX, type CreateStoreValues } from "@/app/lib/dashboard/createStoreSchema";
import { isArabicStoreName } from "@/app/lib/dashboard/createStoreOptions";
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
const FIELD_ORDER: CreateStoreField[] = ["name", "slug", "description", "photo", "logo", "color"];

export function useCreateStoreForm({
  mode,
  seed,
  scenario,
  limitReached,
  retryAt,
}: {
  mode: CreateStoreMode;
  seed: CreateStoreSeed;
  scenario: string;
  limitReached: boolean;
  retryAt: string;
}) {
  const locale = useLocale();
  const t = useTranslation("createStore");
  const schema = useMemo(() => createStoreSchema(createStoreSchemaMessages(t)), [t]);
  const form = useForm<CreateStoreValues>({
    resolver: zodResolver(schema),
    defaultValues: { ...seed, photo: null, logo: null },
    mode: "onChange",
  });
  const { errors: schemaErrors, isDirty } = form.formState;
  const name = useWatch({ control: form.control, name: "name" });
  const slug = useWatch({ control: form.control, name: "slug" });
  const description = useWatch({ control: form.control, name: "description" });
  const color = useWatch({ control: form.control, name: "color" });
  const [face, setFace] = useState<StoreFaceId>(seed.face);
  const [slugError, setSlugError] = useState<string | undefined>();
  const slugTouched = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const slugRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const colorRef = useRef<HTMLInputElement>(null);
  const address = useCreateStoreAddressCheck({ mode, scenario, slug });
  const images = useCreateStoreImages(form);
  const sending = useCreateStoreSend({ mode, scenario, limitReached, retryAt, onSlugTaken: refuseSlug });

  const errors: CreateStoreFieldErrors = {
    name: schemaErrors.name?.message,
    slug: slugError ?? schemaErrors.slug?.message,
    description: schemaErrors.description?.message,
    color: schemaErrors.color?.message,
    photo: images.photo.error,
    logo: images.logo.error,
  };
  const dirty = isDirty || face !== seed.face;
  const { dialog: unsavedDialog } = useUnsavedChanges(dirty);

  function changeName(value: string) {
    form.setValue("name", value, { shouldDirty: true, shouldValidate: true });
    if (!slugTouched.current && mode === "create") {
      const suggested = followedStoreSlug(value);
      // The same address is not checked twice, so nothing would end the "Checking…".
      if (suggested === slug) return;
      // An address that only followed the name is not checked while it is empty:
      // the seller never touched that field, so no rule appears under it.
      form.setValue("slug", suggested, { shouldDirty: true, shouldValidate: suggested !== "" });
      if (suggested === "") form.clearErrors("slug");
      address.markChecking(suggested);
      setSlugError(undefined);
    }
  }

  function changeSlug(value: string) {
    slugTouched.current = true;
    form.setValue("slug", value, { shouldDirty: true, shouldValidate: true });
    address.markChecking(value);
    setSlugError(undefined);
  }

  function changeDescription(value: string) {
    form.setValue("description", value, { shouldDirty: true, shouldValidate: true });
  }

  function changeColor(value: string) {
    form.setValue("color", value, { shouldDirty: true, shouldValidate: true });
  }

  function changeFace(value: StoreFaceId) {
    setFace(value);
  }

  function focusFirstWrong(found: Partial<Record<CreateStoreField, unknown>>) {
    const refs = {
      name: nameRef,
      slug: slugRef,
      description: descriptionRef,
      color: colorRef,
      photo: images.photo.inputRef,
      logo: images.logo.inputRef,
    };
    for (const field of FIELD_ORDER) {
      if (!found[field]) continue;
      refs[field].current?.focus();
      return;
    }
  }

  function refuseSlug() {
    const suggestion = nextFreeSlug(slug.trim());
    address.markTaken(suggestion);
    setSlugError(formatMessage(t.fields.addressTaken, { suggestion: isolate(suggestion) }));
    slugRef.current?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.pending) return;
    void form.handleSubmit(
      (values) => sending.send({ ...values, face }),
      (invalid) => focusFirstWrong(Object.fromEntries(
        FIELD_ORDER.filter((field) => invalid[field]).map((field) => [field, invalid[field]]),
      )),
    )();
  }

  return {
    mode, name, slug, description, color, face, images, errors, unsavedDialog,
    slugStatus: address.slugStatus, slugSuggestion: address.slugSuggestion,
    failure: sending.failure, pending: sending.pending,
    limitReached: sending.limitReached, retryAt: sending.retryAt,
    arabicName: isArabicStoreName(name),
    nameCount: formatMessage(t.fields.nameCount, {
      count: formatNumber(name.trim().length, locale), max: formatNumber(STORE_NAME_MAX, locale),
    }),
    nameRef, slugRef, descriptionRef, colorRef,
    changeName, changeSlug, changeDescription, changeColor, changeFace, submit,
  };
}

export type CreateStoreFormState = ReturnType<typeof useCreateStoreForm>;
