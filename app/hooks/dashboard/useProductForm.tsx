"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { productFormDefaults } from "@/app/helpers/dashboard/productFormDefaults";
import { withServerIds } from "@/app/helpers/dashboard/productRebase";
import { productFormSchemaMessages } from "@/app/helpers/dashboard/productFormValidation";
import { suggestStoreSlug } from "@/app/helpers/dashboard/storeSlug";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import useProductFormOptions from "@/app/hooks/dashboard/useProductFormOptions";
import useProductFormPhotos from "@/app/hooks/dashboard/useProductFormPhotos";
import useProductFormRows from "@/app/hooks/dashboard/useProductFormRows";
import useProductFormStock from "@/app/hooks/dashboard/useProductFormStock";
import useProductFormVersions from "@/app/hooks/dashboard/useProductFormVersions";
import useProductStockHistory from "@/app/hooks/dashboard/useProductStockHistory";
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
  VendorStockMovement,
} from "@/app/lib/dashboard/vendorTypes";
import type { ProductCategoryOption } from "@/app/helpers/dashboard/getSellerCategoryOptions";
import type { Paginated, StoreTheme } from "@/app/lib/global/catalogTypes";
import { routes } from "@/app/lib/global/routes";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";

export type ProductFormSeed = {
  /** The saved product; null for a new one. */
  product: VendorProduct | null;
  store: VendorStore;
  theme: StoreTheme;
  categories: ProductCategoryOption[];
  history: Paginated<VendorStockMovement> | null;
  readOnly: boolean;
};

const fieldOptions = { shouldDirty: true, shouldValidate: true };

/*
  The product form's state (build notes 6): the schema in the page's words,
  the values it starts from, the address that follows the name until the
  seller types one, the photos, the options and their stock, and the warning
  before leaving with changes. It also holds the product as the server last
  gave it, which a save compares the form with.
*/
export function useProductForm(seed: ProductFormSeed) {
  const locale = useLocale();
  const t = useTranslation("productForm");
  const joiner = useTranslation("common.listJoiner");
  const [product, setProduct] = useState(seed.product);
  // Set as soon as a new product is created, before it could be read back.
  const [productId, setProductId] = useState(seed.product?.id ?? null);
  // The photos this form has held. A save leaves any other photo of the product alone.
  const knownPhotos = useRef(new Set(seed.product?.images.map((image) => image.id)));
  const defaults = useMemo(() => productFormDefaults(seed.product), [seed.product]);
  // A hidden category reads as none, so a product that has one needs no new choice.
  const categoryRequired = !product || product.category !== null;
  const schema = useMemo(
    () =>
      productFormSchema(productFormSchemaMessages(t, locale, joiner), { categoryRequired }),
    [t, locale, joiner, categoryRequired],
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
  const photos = useProductFormPhotos({ form, focus: rows.focus });
  const { startAgain: startPhotosAgain } = photos;
  const stockHistory = useProductStockHistory(seed.history);
  const storeId = Number(seed.store.id);
  const stock = useProductFormStock({
    product,
    name,
    photoUrl: photos.list[0]?.url,
    storeId,
    onStockChanged: () => {
      if (productId) void stockHistory.show(productId, 1);
    },
  });
  // A saved product's address is already shared, so a new name never moves it.
  const slugTouched = useRef(seed.product !== null);
  const dirty = form.formState.isDirty;

  /*
    A new product was made: from here on this form edits it. Only the address
    changes (Next.js keeps the page and what was typed), so a retry or a reload
    never makes the product twice.
  */
  function created(id: string) {
    setProductId(id);
    slugTouched.current = true;
    window.history.replaceState(null, "", routes.vendor.product(locale, id));
    void stockHistory.show(id, 1);
  }

  /*
    The product was read after a save that did not finish. What the seller
    typed stays; only what arrived gets its id, and the changes are measured
    from the product as it is now.
  */
  function adopt(fresh: VendorProduct, previous: VendorProduct | null) {
    const saved = productFormDefaults(fresh);
    const next = withServerIds(form.getValues(), fresh, previous, photos.lostKey());
    next.photos.forEach(({ id }) => id && knownPhotos.current.add(id));
    photos.settleLost(next.photos);
    form.reset(saved, { keepValues: true });
    form.setValue("optionKinds", next.optionKinds, { shouldDirty: true });
    form.setValue("versions", next.versions, { shouldDirty: true });
    form.setValue("photos", next.photos, { shouldDirty: true });
    setBaseline(saved);
    setProduct(fresh);
  }

  /*
    The save went through. The Back button brings this page back as it was
    left (FreshVisit), so it starts again from what was saved: from `fresh`,
    or from what is on screen when the product couldn't be read.
  */
  const startAgain = useCallback(
    (fresh: VendorProduct | null) => {
      const saved = fresh ? productFormDefaults(fresh) : form.getValues();
      if (fresh) {
        setProduct(fresh);
        knownPhotos.current = new Set(fresh.images.map((image) => image.id));
      }
      slugTouched.current = true;
      setBaseline(saved);
      clearNotice();
      form.reset(saved);
      startPhotosAgain(saved.photos);
    },
    [form, clearNotice, startPhotosAgain],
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
    mode: productId ? ("edit" as const) : ("new" as const),
    productId,
    product,
    store: seed.store,
    storeId,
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
    stockHistory,
    rows,
    dirty,
    unsavedDialog,
    requestLeave,
    created,
    adopt,
    startAgain,
    knownPhotoIds: () => knownPhotos.current,
    changeName,
    changeSlug,
    changeDescription,
    changeCategory,
    changeStatus,
    ...versionFields,
  };
}

export type ProductFormState = ReturnType<typeof useProductForm>;
