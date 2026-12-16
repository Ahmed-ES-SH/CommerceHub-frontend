"use client";

import FieldWrapper, { FIELD_CONTROL_CLASS } from "@/app/components/global/form/FieldWrapper";
import CreateStoreAddressField from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreAddressField";
import CreateStoreFieldLabel from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreFieldLabel";
import CreateStoreImages from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreImages";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";
import { STORE_NAME_MAX } from "@/app/lib/dashboard/createStoreSchema";
import { cn } from "@/app/lib/global/utils";

type CreateStoreDetailsPanelProps = {
  form: CreateStoreFormState;
};

/*
  The first panel of the page: the name, the address, the description and
  the images of the store (build notes 08).
*/
export default function CreateStoreDetailsPanel({ form }: CreateStoreDetailsPanelProps) {
  const t = useTranslation("createStore");
  const {
    errors,
    name,
    nameCount,
    description,
    nameRef,
    descriptionRef,
    changeName,
    changeDescription,
  } = form;

  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-5">
      <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.panels.store}
      </h2>
      <FieldWrapper
        id="create-store-name"
        label={<CreateStoreFieldLabel label={t.fields.name} need={t.fields.required} needHidden />}
        error={errors.name}
        labelAction={
          <span className="tnum text-[0.85rem] text-dusk-ink">{nameCount}</span>
        }
      >
        {(controlProps) => (
          <input
            {...controlProps}
            ref={nameRef}
            type="text"
            dir="auto"
            aria-required="true"
            autoComplete="off"
            maxLength={STORE_NAME_MAX}
            value={name}
            onChange={(event) => changeName(event.target.value)}
            className={cn(FIELD_CONTROL_CLASS, "col-span-2 h-12")}
          />
        )}
      </FieldWrapper>
      <CreateStoreAddressField form={form} />
      <FieldWrapper
        id="create-store-description"
        label={<CreateStoreFieldLabel label={t.fields.description} need={t.fields.required} needHidden />}
        error={errors.description}
      >
        {(controlProps) => (
          <textarea
            {...controlProps}
            ref={descriptionRef}
            rows={3}
            dir="auto"
            aria-required="true"
            value={description}
            onChange={(event) => changeDescription(event.target.value)}
            className={cn(FIELD_CONTROL_CLASS, "col-span-2 min-h-24 py-3 leading-relaxed")}
          />
        )}
      </FieldWrapper>
      <CreateStoreImages form={form} />
    </section>
  );
}
