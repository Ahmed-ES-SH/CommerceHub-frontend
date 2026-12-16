"use client";

import CreateStoreDetailsPanel from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreDetailsPanel";
import CreateStoreInfoBand from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreInfoBand";
import CreateStoreLookPanel from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreLookPanel";
import CreateStorePhoneStrip from "@/app/components/vendorDashboard/vendor/create-store/CreateStorePhoneStrip";
import CreateStorePreviewPanel from "@/app/components/vendorDashboard/vendor/create-store/CreateStorePreviewPanel";
import CreateStoreRejectedPanel from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreRejectedPanel";
import CreateStoreSend from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreSend";
import { storeLayerStyle } from "@/app/helpers/dashboard/storeLayerStyle";
import {
  useCreateStoreForm,
  type CreateStoreMode,
  type CreateStoreSeed,
} from "@/app/hooks/dashboard/useCreateStoreForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type CreateStoreFormProps = {
  mode: CreateStoreMode;
  seed: CreateStoreSeed;
  scenario: string;
  /** True when the seller sent too often and must wait. */
  limitReached: boolean;
  /** The admin's reason for turning the store down. */
  rejectionReason: string;
  retryAt: string;
};

/*
  The form of the Create store page (build notes 08). What to know comes
  first, then the fields with the live preview, and the button that sends the
  store for review ends it. The same form is used again after a rejection.
*/
export default function CreateStoreForm({
  mode,
  seed,
  scenario,
  limitReached,
  rejectionReason,
  retryAt,
}: CreateStoreFormProps) {
  const t = useTranslation("createStore.preview");
  const form = useCreateStoreForm({ mode, seed, scenario, limitReached, retryAt });

  return (
    <>
      {mode === "rejected" && <CreateStoreRejectedPanel reason={rejectionReason} />}
      <CreateStoreInfoBand />
      <form
        onSubmit={form.submit}
        noValidate
        style={storeLayerStyle(form.color)}
        // The site's header and the strip must not cover the field that has the focus.
        className="flex flex-col gap-6 [&_:is(input,textarea)]:scroll-mt-28 max-lg:[&_:is(input,textarea)]:scroll-mt-40"
      >
        <CreateStorePhoneStrip name={form.name.trim() || t.defaultName} face={form.face} />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-6">
            <CreateStoreDetailsPanel form={form} />
            <CreateStoreLookPanel form={form} />
          </div>
          <CreateStorePreviewPanel form={form} />
          <CreateStoreSend form={form} />
        </div>
      </form>
      {form.unsavedDialog}
    </>
  );
}
