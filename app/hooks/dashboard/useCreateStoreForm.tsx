"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";
import { useRouter } from "next/navigation";
import { useCreateStoreAddressCheck } from "@/app/hooks/dashboard/useCreateStoreAddressCheck";
import { useCreateStoreLogoPreview } from "@/app/hooks/dashboard/useCreateStoreLogoPreview";
import {
  createStoreSchemaMessages,
  type CreateStoreField,
  type CreateStoreFieldErrors,
} from "@/app/helpers/dashboard/createStoreValidation";
import { submitStore, type SubmitStoreResult } from "@/app/helpers/dashboard/submitStore";
import { nextFreeSlug, suggestStoreSlug } from "@/app/helpers/dashboard/storeSlug";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import { createStoreSchema, STORE_NAME_MAX } from "@/app/lib/dashboard/createStoreSchema";
import { isArabicStoreName } from "@/app/lib/dashboard/createStoreOptions";
import { clearStoreDraft } from "@/app/lib/global/storeDraftStore";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";
import { routes } from "@/app/lib/global/routes";

export type CreateStoreMode = "create" | "rejected";
export type CreateStoreSeed = {
  name: string;
  slug: string;
  description: string;
  color: string;
  face: StoreFaceId;
};

const FIELD_ORDER: CreateStoreField[] = ["name", "slug", "description", "color", "logo"];
type CreateStoreValues = z.infer<ReturnType<typeof createStoreSchema>>;

export function useCreateStoreForm({
  mode,
  seed,
  scenario,
  limitReached,
  retryAt: initialRetryAt,
}: {
  mode: CreateStoreMode;
  seed: CreateStoreSeed;
  scenario: string;
  limitReached: boolean;
  retryAt: string;
}) {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslation("createStore");
  const schema = useMemo(() => createStoreSchema(createStoreSchemaMessages(t)), [t]);
  const form = useForm<CreateStoreValues>({
    resolver: zodResolver(schema),
    defaultValues: { ...seed, logo: null as File | null },
    mode: "onChange",
  });
  const { errors: schemaErrors, isDirty } = form.formState;
  const name = useWatch({ control: form.control, name: "name" });
  const slug = useWatch({ control: form.control, name: "slug" });
  const description = useWatch({ control: form.control, name: "description" });
  const color = useWatch({ control: form.control, name: "color" });
  const logo = useWatch({ control: form.control, name: "logo" });
  const [face, setFace] = useState<StoreFaceId>(seed.face);
  const [failure, setFailure] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [limitReachedState, setLimitReachedState] = useState(limitReached);
  const [retryAt, setRetryAt] = useState(initialRetryAt);
  const [slugError, setSlugError] = useState<string | undefined>();
  const slugTouched = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const slugRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const colorRef = useRef<HTMLInputElement>(null);
  const logoRef = useRef<HTMLInputElement>(null);
  const address = useCreateStoreAddressCheck({ mode, scenario, slug });
  const logoPreview = useCreateStoreLogoPreview();

  const errors: CreateStoreFieldErrors = {
    name: schemaErrors.name?.message,
    slug: slugError ?? schemaErrors.slug?.message,
    description: schemaErrors.description?.message,
    color: schemaErrors.color?.message,
    logo: schemaErrors.logo?.message,
  };
  const dirty = isDirty || face !== seed.face;
  const { dialog: unsavedDialog } = useUnsavedChanges(dirty);

  function changeName(value: string) {
    form.setValue("name", value, { shouldDirty: true, shouldValidate: true });
    if (!slugTouched.current && mode === "create") {
      const suggested = suggestStoreSlug(value);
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

  function changeLogo(file: File | null) {
    logoPreview.updateLogoPreview(file);
    form.setValue("logo", file, { shouldDirty: true, shouldValidate: true });
    void form.trigger("logo");
  }

  function changeFace(value: StoreFaceId) {
    setFace(value);
  }

  function focusFirstWrong(found: Partial<Record<CreateStoreField, unknown>>) {
    const refs = { name: nameRef, slug: slugRef, description: descriptionRef, color: colorRef, logo: logoRef };
    for (const field of FIELD_ORDER) {
      if (!found[field]) continue;
      refs[field].current?.focus();
      return;
    }
  }

  async function sendStore(values: CreateStoreValues) {
    setFailure(null);
    setPending(true);
    let result: SubmitStoreResult;
    try {
      result = await submitStore({ ...values, face, resending: mode === "rejected", scenario });
    } catch {
      // The request itself broke (network): the same answer as a failed send,
      // so the button never stays on "Sending...".
      result = { ok: false, code: "COULD_NOT_SEND" };
    }
    if (!result.ok) {
      setPending(false);
      if (result.code === "SLUG_TAKEN") {
        const suggestion = nextFreeSlug(slug.trim());
        address.markTaken(suggestion);
        setSlugError(formatMessage(t.fields.addressTaken, { suggestion: isolate(suggestion) }));
        slugRef.current?.focus();
        return;
      }
      if (result.code === "TOO_MANY_TRIES") {
        setRetryAt(result.retry_at);
        setLimitReachedState(true);
        return;
      }
      setFailure(t.actions.failed);
      return;
    }
    clearStoreDraft();
    router.replace(routes.vendor.overview(locale));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    void form.handleSubmit(
      (values) => sendStore(values),
      (invalid) => focusFirstWrong(Object.fromEntries(
        FIELD_ORDER.filter((field) => invalid[field]).map((field) => [field, invalid[field]]),
      )),
    )();
  }

  return {
    mode, name, slug, description, color, face, logo, logoUrl: logoPreview.logoUrl,
    slugStatus: address.slugStatus, slugSuggestion: address.slugSuggestion, errors,
    failure, pending, dirty, limitReached: limitReachedState,
    arabicName: isArabicStoreName(name),
    nameCount: formatMessage(t.fields.nameCount, {
      count: formatNumber(name.trim().length, locale), max: formatNumber(STORE_NAME_MAX, locale),
    }),
    retryAt, nameRef, slugRef, descriptionRef, colorRef, logoRef,
    changeName, changeSlug, changeDescription, changeColor, changeFace, changeLogo, submit,
    unsavedDialog,
  };
}

export type CreateStoreFormState = ReturnType<typeof useCreateStoreForm>;
