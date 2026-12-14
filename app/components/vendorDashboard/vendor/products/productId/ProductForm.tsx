"use client";

import { ArrowLeft } from "lucide-react";
import ErrorSummary from "@/app/components/global/form/ErrorSummary";
import SaveBar from "@/app/components/global/form/SaveBar";
import PillLink from "@/app/components/global/PillLink";
import ProductFormBasics from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormBasics";
import ProductFormOptions from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormOptions";
import ProductFormPhotos from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormPhotos";
import ProductFormPreview from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormPreview";
import ProductFormSuspendedNote from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormSuspendedNote";
import VendorStockDialog from "@/app/components/vendorDashboard/shared/VendorStockDialog";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import useProductFormErrors from "@/app/hooks/dashboard/useProductFormErrors";
import useProductFormSave from "@/app/hooks/dashboard/useProductFormSave";
import { useProductForm } from "@/app/hooks/dashboard/useProductForm";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormData } from "@/app/helpers/dashboard/getProductFormData";
import { routes } from "@/app/lib/global/routes";

/*
  The vendor product form (screen V5, build notes 6): the basics, the status,
  the photos, one version or several options, the preview, saving and the
  store states. The dialogs stand outside the form: Adjust stock is a form of
  its own.
*/
export default function ProductForm({
  data,
  scenario,
}: {
  data: ProductFormData;
  scenario: string;
}) {
  const locale = useLocale();
  const t = useTranslation("productForm");
  const readOnly = data.store.status === "suspended";
  const form = useProductForm({
    mode: data.mode,
    product: data.product,
    store: data.store,
    theme: data.theme,
    categories: data.categories,
    readOnly,
    scenario,
  });
  const errors = useProductFormErrors(form);
  const save = useProductFormSave({ productForm: form, errors, scenario });

  const title = data.mode === "edit" ? t.title.edit : t.title.new;
  const subtitle =
    data.mode === "edit" && data.product
      ? data.product.name
      : formatMessage(t.subtitleNew, { store: isolate(data.store.name) });
  const { uploadingCount } = form.photos;

  function barStatus(): string {
    if (uploadingCount > 0) return formatPlural(t.bar.uploading, uploadingCount, locale);
    if (data.mode === "new") return t.bar.notSaved;
    return form.dirty ? t.bar.unsaved : t.bar.saved;
  }

  return (
    <>
      <form onSubmit={save.submit} noValidate className="flex flex-col gap-6 pb-6">
        <header className="flex flex-col gap-4">
          <PillLink
            href={routes.vendor.products(locale)}
            variant="lineSmall"
            className="inline-flex items-center gap-2 self-start"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" focusable="false" />
            {t.back}
          </PillLink>
          <div className="flex flex-col gap-1.5">
            <h1 className="text-headline text-night-ink">{title}</h1>
            <p className="m-0 text-[0.98rem] text-dusk-ink">
              <bdi>{subtitle}</bdi>
            </p>
          </div>
          {readOnly && <ProductFormSuspendedNote />}
        </header>

        <ErrorSummary
          title={errors.summaryTitle}
          errors={save.showSummary ? errors.summary : []}
        />
        {save.failure && (
          <p
            role="alert"
            className="m-0 rounded-[10px] border-2 border-error-brick p-4 font-semibold text-error-brick"
          >
            {save.failure}
          </p>
        )}

        <fieldset disabled={save.saving} className="m-0 min-w-0 border-0 p-0">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ProductFormBasics form={form} errors={errors} />
            </div>
            <div className="order-1 min-w-0 lg:order-none lg:col-span-3 lg:row-start-2">
              <ProductFormPhotos
                photos={form.photos}
                readOnly={form.readOnly}
                locked={save.saving}
              />
            </div>
            <div className="order-2 lg:order-none lg:col-span-3 lg:row-start-3">
              <ProductFormOptions form={form} errors={errors} />
            </div>
            <div className="order-3 lg:order-none lg:col-span-1 lg:col-start-3 lg:row-start-1">
              <ProductFormPreview form={form} />
            </div>
          </div>
        </fieldset>

        {!readOnly && (
          <SaveBar
            status={barStatus()}
            saveLabel={t.bar.save}
            discardLabel={t.bar.cancel}
            saveDisabled={uploadingCount > 0}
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
