"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useMemo, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { productFormSchemaMessages } from "@/app/helpers/dashboard/productFormValidation";
import { suggestStoreSlug } from "@/app/helpers/dashboard/storeSlug";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import {
  productFormDefaults,
  productFormSchema,
  type ProductFormValues,
} from "@/app/lib/dashboard/productFormSchema";
import type {
  VendorProduct,
  VendorProductStatus,
} from "@/app/lib/dashboard/vendorTypes";
import type { ProductCategoryOption } from "@/app/helpers/dashboard/getProductCategoryOptions";
import type { StoreTheme } from "@/app/lib/global/catalogTypes";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";

export type ProductFormSeed = {
  mode: "new" | "edit";
  product: VendorProduct | null;
  store: VendorStore;
  theme: StoreTheme;
  categories: ProductCategoryOption[];
  readOnly: boolean;
};

const fieldOptions = { shouldDirty: true, shouldValidate: true };

/*
  The product form's state (build notes 6): the schema in the page's words,
  the values it starts from, the address that follows the name until the
  seller types one, and the warning before leaving with changes.
*/
export function useProductForm(seed: ProductFormSeed) {
  const locale = useLocale();
  const t = useTranslation("productForm");
  const defaults = useMemo(() => productFormDefaults(seed.product), [seed.product]);
  const schema = useMemo(
    () => productFormSchema(productFormSchemaMessages(t, locale)),
    [t, locale],
  );
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(schema),
    defaultValues: defaults,
    mode: "onChange",
  });

  const name = useWatch({ control: form.control, name: "name" });
  const slug = useWatch({ control: form.control, name: "slug" });
  const description = useWatch({ control: form.control, name: "description" });
  const categoryId = useWatch({ control: form.control, name: "categoryId" });
  const status = useWatch({ control: form.control, name: "status" });
  const versions = useWatch({ control: form.control, name: "versions" });
  // A saved product's address is already shared, so a new name never moves it.
  const slugTouched = useRef(seed.mode === "edit");
  const dirty = form.formState.isDirty;

  /*
    The Back button brings this page back as it was left (FreshVisit). So a
    saved new product leaves an empty form, never one that saves it twice,
    and a saved edit starts again from what was saved.
  */
  const startAgain = useCallback(
    (saved: ProductFormValues) => {
      slugTouched.current = seed.mode === "edit";
      form.reset(seed.mode === "edit" ? saved : defaults);
    },
    [form, defaults, seed.mode],
  );

  const typedName = (name ?? "").trim();
  const { dialog: unsavedDialog, requestLeave } = useUnsavedChanges(dirty, {
    title: t.unsaved.title,
    description: typedName
      ? formatMessage(t.unsaved.description, { name: isolate(typedName) })
      : t.unsaved.descriptionNoName,
  });

  const changeName = useCallback(
    (value: string) => {
      form.setValue("name", value, fieldOptions);
      if (slugTouched.current) return;
      const suggested = suggestStoreSlug(value);
      // The seller never touched this field, so an empty suggestion is no error yet.
      form.setValue("slug", suggested, {
        shouldDirty: true,
        shouldValidate: suggested !== "",
      });
      if (suggested === "") form.clearErrors("slug");
    },
    [form],
  );

  const changeSlug = useCallback(
    (value: string) => {
      slugTouched.current = true;
      form.setValue("slug", value, fieldOptions);
    },
    [form],
  );

  const changeDescription = useCallback(
    (value: string) => form.setValue("description", value, fieldOptions),
    [form],
  );

  const changeCategory = useCallback(
    (value: string) => form.setValue("categoryId", value, fieldOptions),
    [form],
  );

  const changeStatus = useCallback(
    (value: VendorProductStatus) => form.setValue("status", value, fieldOptions),
    [form],
  );

  const setVersionSku = useCallback(
    (index: number, value: string) => {
      form.setValue(`versions.${index}.sku`, value, fieldOptions);
    },
    [form],
  );

  const setVersionPrice = useCallback(
    (index: number, cents: number | null) => {
      form.setValue(`versions.${index}.priceCents`, cents, fieldOptions);
      // The old price is checked against the price, so its message follows too.
      void form.trigger(`versions.${index}.compareAtPriceCents`);
    },
    [form],
  );

  const setVersionCompareAt = useCallback(
    (index: number, cents: number | null) => {
      form.setValue(`versions.${index}.compareAtPriceCents`, cents, fieldOptions);
    },
    [form],
  );

  const setVersionStock = useCallback(
    (index: number, value: number) => {
      form.setValue(`versions.${index}.onHand`, value, fieldOptions);
    },
    [form],
  );

  return {
    form,
    mode: seed.mode,
    product: seed.product,
    store: seed.store,
    theme: seed.theme,
    categories: seed.categories,
    readOnly: seed.readOnly,
    name,
    slug,
    description,
    categoryId,
    status,
    versions,
    dirty,
    unsavedDialog,
    requestLeave,
    startAgain,
    changeName,
    changeSlug,
    changeDescription,
    changeCategory,
    changeStatus,
    setVersionSku,
    setVersionPrice,
    setVersionCompareAt,
    setVersionStock,
  };
}

export type ProductFormState = ReturnType<typeof useProductForm>;
