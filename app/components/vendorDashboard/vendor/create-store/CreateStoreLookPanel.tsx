"use client";

import VendorTypefaceCards from "@/app/components/vendorDashboard/shared/VendorTypefaceCards";
import CreateStoreColorField from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreColorField";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";

/*
  The second panel of the page: the color and the typeface of the store
  (build notes 08).
*/
export default function CreateStoreLookPanel({ form }: { form: CreateStoreFormState }) {
  const t = useTranslation("createStore");
  const locale = useLocale();

  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-5">
      <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.panels.look}
      </h2>
      <CreateStoreColorField form={form} />
      <VendorTypefaceCards
        name={form.name.trim() || t.preview.defaultName}
        face={form.face}
        onChange={form.changeFace}
        legend={t.fields.typeface}
        labels={t.faces}
        arabicSample={locale === "ar" && !form.arabicName ? t.fields.arabicSample : null}
        note={form.arabicName ? t.fields.typefaceNote : null}
        idPrefix="create"
      />
    </section>
  );
}
