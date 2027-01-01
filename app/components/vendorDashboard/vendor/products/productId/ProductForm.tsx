"use client";

import Image from "next/image";
import { useRef } from "react";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import ErrorSummary from "@/app/components/global/form/ErrorSummary";
import SaveBar from "@/app/components/global/form/SaveBar";
import ProductFormBasics from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormBasics";
import ProductFormHistory from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormHistory";
import ProductFormOptions from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormOptions";
import ProductFormPhotos from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormPhotos";
import ProductFormPreview from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormPreview";
import ProductFormSaveFailure from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormSaveFailure";
import ProductFormSuspendedNote from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormSuspendedNote";
import VendorStockDialog from "@/app/components/vendorDashboard/shared/VendorStockDialog";
import { isPickedPhoto } from "@/app/helpers/dashboard/isPickedPhoto";
import { saveBarState } from "@/app/helpers/dashboard/saveBarState";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import useProductFormErrors from "@/app/hooks/dashboard/useProductFormErrors";
import useProductFormSave from "@/app/hooks/dashboard/useProductFormSave";
import { useProductForm } from "@/app/hooks/dashboard/useProductForm";
import { useLocale } from "@/app/hooks/global/useLocale";
import useSaveShortcut from "@/app/hooks/global/useSaveShortcut";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormData } from "@/app/helpers/dashboard/getProductFormData";
import { routes } from "@/app/lib/global/routes";

/*
  The vendor product form (screen V5, build notes 6): the basics, the status,
  the photos, one version or several options, the preview, the stock history
  of a saved product, saving and the store states. The dialogs stand outside
  the form: Adjust stock is a form of its own.
*/
export default function ProductForm({
  data,
  demoSeller,
}: {
  data: ProductFormData;
  /** The shared demo seller, who can't add or delete photos. */
  demoSeller: boolean;
}) {
  const locale = useLocale();
  const t = useTranslation("productForm");
  const readOnly = data.store.status === "suspended";
  const formRef = useRef<HTMLFormElement>(null);
  const form = useProductForm({ ...data, readOnly });
  const errors = useProductFormErrors(form);
  const save = useProductFormSave({ productForm: form, errors });
  const editing = form.mode === "edit";

  const { uploadingCount } = form.photos;
  const typedName = (form.name ?? "").trim();
  const mainPhoto = form.photos.list[0];
  const shortcutEnabled =
    !readOnly && !save.saving && uploadingCount === 0 && !(editing && !form.dirty);
  useSaveShortcut(formRef, shortcutEnabled);

  const title = editing ? <bdi>{form.product?.name || typedName || t.title.edit}</bdi> : t.title.new;
  const description = editing
    ? t.title.edit
    : formatMessage(t.subtitleNew, { store: isolate(data.store.name) });
  const leading =
    editing && mainPhoto ? (
      <span className="relative block size-12 overflow-hidden rounded-[10px] border border-kerb-line bg-pavement">
        <Image
          src={mainPhoto.url}
          alt=""
          fill
          sizes="48px"
          unoptimized={isPickedPhoto(mainPhoto.url)}
          className="object-cover"
        />
      </span>
    ) : undefined;

  function saveBarProps() {
    const state = saveBarState(form.dirty, false);
    if (uploadingCount > 0) {
      const status = formatPlural(t.bar.uploading, uploadingCount, locale);
      if (editing || form.dirty) return { state, status };
      return { status };
    }
    if (!editing && !form.dirty) return { status: t.bar.notSaved };
    return { state };
  }

  return (
    <>
      <form ref={formRef} onSubmit={save.submit} noValidate className="flex flex-col gap-6">
        <DashboardPageHeading
          title={title}
          description={description}
          leading={leading}
          back={{ href: routes.vendor.products(locale), label: t.back }}
        />
        {readOnly && <ProductFormSuspendedNote />}

        <ErrorSummary
          title={errors.summaryTitle}
          errors={save.showSummary ? errors.summary : []}
        />
        {save.failure && <ProductFormSaveFailure failure={save.failure} />}

        <fieldset disabled={save.saving} className="m-0 min-w-0 border-0 p-0">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1">
              <ProductFormPhotos
                photos={form.photos}
                productName={typedName}
                readOnly={form.readOnly}
                locked={save.saving}
                demoSeller={demoSeller}
              />
            </div>
            <div className="min-w-0 lg:col-start-1 lg:row-start-2">
              <ProductFormBasics form={form} errors={errors} />
            </div>
            {/* The column is as tall as the two panels beside it, so the sticky
                card inside stops there and never slides over the options. */}
            <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-stretch">
              <div className="lg:sticky lg:top-20">
                <ProductFormPreview form={form} />
              </div>
            </div>
            <div className="min-w-0 lg:col-span-2 lg:col-start-1 lg:row-start-3">
              <ProductFormOptions form={form} errors={errors} />
            </div>
          </div>
        </fieldset>

        {form.productId && (
          <ProductFormHistory
            productId={form.productId}
            history={form.stockHistory}
            variants={form.product?.variants ?? []}
          />
        )}

        {!readOnly && (
          <SaveBar
            {...saveBarProps()}
            saveLabel={t.bar.save}
            discardLabel={t.bar.cancel}
            saveDisabled={uploadingCount > 0 || (editing && !form.dirty)}
            busy={save.saving}
            busyLabel={t.bar.saving}
            onDiscard={() => form.requestLeave(routes.vendor.products(locale))}
          />
        )}
      </form>
      {form.unsavedDialog}
      <VendorStockDialog adjust={form.stock.adjust} locale={locale} />
    </>
  );
}
