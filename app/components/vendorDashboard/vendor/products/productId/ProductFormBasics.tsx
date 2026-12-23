"use client";

import ChoiceCards from "@/app/components/global/form/ChoiceCards";
import FieldWrapper, {
  FIELD_CONTROL_CLASS,
} from "@/app/components/global/form/FieldWrapper";
import SelectField from "@/app/components/global/form/SelectField";
import StoreAddressBox from "@/app/components/vendorDashboard/shared/StoreAddressBox";
import ProductFormStatusNote from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormStatusNote";
import type { ProductCategoryOption } from "@/app/helpers/dashboard/getSellerCategoryOptions";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductFormErrors } from "@/app/hooks/dashboard/useProductFormErrors";
import type { ProductFormState } from "@/app/hooks/dashboard/useProductForm";
import {
  productEditStatusChoices,
  productStatusChoices,
} from "@/app/lib/dashboard/productFormOptions";
import {
  PRODUCT_DESCRIPTION_MAX,
  PRODUCT_NAME_MAX,
} from "@/app/lib/dashboard/productFormSchema";
import type { VendorProductStatus } from "@/app/lib/dashboard/vendorTypes";
import { cn } from "@/app/lib/global/utils";

/* Categories keep the parent order they come in, so each parent is one optgroup. */
function groupCategories(categories: ProductCategoryOption[]) {
  return categories.reduce<{ parent: string; options: ProductCategoryOption[] }[]>(
    (groups, category) => {
      const last = groups.at(-1);
      if (last?.parent === category.parent) last.options.push(category);
      else groups.push({ parent: category.parent, options: [category] });
      return groups;
    },
    [],
  );
}

/*
  Basics (build notes 6): the name, the web address, the description, the
  category and the status of the product.
*/
export default function ProductFormBasics({
  form,
  errors,
}: {
  form: ProductFormState;
  errors: ProductFormErrors;
}) {
  const t = useTranslation("productForm");
  const choices = form.mode === "edit" ? productEditStatusChoices : productStatusChoices;
  const categoryGroups = groupCategories(form.categories);
  // The API names a hidden category, and the public tree the form reads doesn't hold it.
  const categoryHidden = form.product !== null && form.product.category === null;

  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4">
      <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.panels.basics}
      </h2>

      <FieldWrapper id="product-name" label={t.fields.name} error={errors.errors.name}>
        {(controlProps) => (
          <input
            {...controlProps}
            type="text"
            dir="auto"
            autoComplete="off"
            aria-required="true"
            maxLength={PRODUCT_NAME_MAX}
            value={form.name}
            readOnly={form.readOnly}
            onChange={(event) => form.changeName(event.target.value)}
            className={cn(FIELD_CONTROL_CLASS, "col-span-2 h-12")}
          />
        )}
      </FieldWrapper>

      <FieldWrapper id="product-slug" label={t.fields.address} error={errors.errors.slug}>
        {(controlProps) => (
          <div className="col-span-2">
            <StoreAddressBox
              {...controlProps}
              prefix={`/s/${form.store.slug}/products/`}
              aria-required="true"
              value={form.slug}
              readOnly={form.readOnly}
              onChange={(event) => form.changeSlug(event.target.value)}
            />
          </div>
        )}
      </FieldWrapper>

      <FieldWrapper
        id="product-description"
        label={t.fields.descriptionOptional}
        error={errors.errors.description}
      >
        {(controlProps) => (
          <textarea
            {...controlProps}
            rows={3}
            dir="auto"
            maxLength={PRODUCT_DESCRIPTION_MAX}
            value={form.description}
            readOnly={form.readOnly}
            onChange={(event) => form.changeDescription(event.target.value)}
            className={cn(FIELD_CONTROL_CLASS, "col-span-2 min-h-28 py-3 leading-relaxed")}
          />
        )}
      </FieldWrapper>

      <SelectField
        id="product-category"
        label={t.fields.category}
        hint={categoryHidden ? t.fields.categoryHidden : undefined}
        error={errors.errors.category}
        value={form.categoryId}
        aria-required={categoryHidden ? undefined : "true"}
        disabled={form.readOnly}
        onChange={(event) => form.changeCategory(event.target.value)}
      >
        <option value="">{t.fields.categoryPlaceholder}</option>
        {categoryGroups.map((group) => (
          <optgroup key={group.parent} label={group.parent}>
            {group.options.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </optgroup>
        ))}
      </SelectField>

      <div className="flex flex-col gap-3">
        <ChoiceCards
          id="product-status"
          name="status"
          label={t.fields.status}
          columns={choices.length === 3 ? 3 : 2}
          value={form.status}
          disabled={form.readOnly}
          onChange={(event) => form.changeStatus(event.target.value as VendorProductStatus)}
          options={choices.map((choice) => ({
            value: choice,
            label: t.statusChoices[choice].label,
            description: t.statusChoices[choice].description,
          }))}
        />
        <ProductFormStatusNote store={form.store} />
      </div>
    </section>
  );
}
