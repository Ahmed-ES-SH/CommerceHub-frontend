"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { productFormDefaults } from "@/app/helpers/dashboard/productFormDefaults";
import { productFormSchemaMessages } from "@/app/helpers/dashboard/productFormValidation";
import { suggestStoreSlug } from "@/app/helpers/dashboard/storeSlug";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import useProductFormOptions from "@/app/hooks/dashboard/useProductFormOptions";
import useProductFormPhotos from "@/app/hooks/dashboard/useProductFormPhotos";
import useProductFormRows from "@/app/hooks/dashboard/useProductFormRows";
import useProductFormStock from "@/app/hooks/dashboard/useProductFormStock";
import useProductFormVersions from "@/app/hooks/dashboard/useProductFormVersions";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import {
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
  /** The development state switch (app/helpers/global/getMockScenario.ts). */
  scenario: string;
};

const fieldOptions = { shouldDirty: true, shouldValidate: true };

/*
  The product form's state (build notes 6): the schema in the page's words,
  the values it starts from, the address that follows the name until the
  seller types one, the photos, the options and their stock, and the warning
  before leaving with changes.
*/
export function useProductForm(seed: ProductFormSeed) {
  const locale = useLocale();
  const t = useTranslation("productForm");
  const joiner = useTranslation("common.listJoiner");
  const defaults = useMemo(() => productFormDefaults(seed.product), [seed.product]);
  const schema = useMemo(
    () => productFormSchema(productFormSchemaMessages(t, locale, joiner)),
    [t, locale, joiner],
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
  // What was last saved: the options go back to it when they are archived.
  const [baseline, setBaseline] = useState(defaults);
  const versionFields = useProductFormVersions(form);
  const options = useProductFormOptions(form, baseline);
  const { clearNotice } = options;
  const rows = useProductFormRows();
  const photos = useProductFormPhotos({
    form,
    productId: seed.product?.id,
    scenario: seed.scenario,
    focus: rows.focus,
  });
  const { startAgain: startPhotosAgain } = photos;
  const stock = useProductFormStock({
    product: seed.product,
    name,
    photoUrl: photos.list[0]?.url,
    scenario: seed.scenario,
  });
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
      const start = seed.mode === "edit" ? saved : defaults;
      slugTouched.current = seed.mode === "edit";
      setBaseline(start);
      clearNotice();
      form.reset(start);
      startPhotosAgain(start.photos);
    },
    [form, defaults, seed.mode, clearNotice, startPhotosAgain],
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
    photos,
    options,
    stock,
    rows,
    dirty,
    unsavedDialog,
    requestLeave,
    startAgain,
    changeName,
    changeSlug,
    changeDescription,
    changeCategory,
    changeStatus,
    ...versionFields,
  };
}

export type ProductFormState = ReturnType<typeof useProductForm>;
