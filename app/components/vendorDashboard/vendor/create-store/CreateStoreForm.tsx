"use client";

import CreateStoreDetailsPanel from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreDetailsPanel";
import CreateStoreGoodToKnow from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreGoodToKnow";
import CreateStoreLookPanel from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreLookPanel";
import CreateStoreNextSteps from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreNextSteps";
import CreateStorePreviewPanel from "@/app/components/vendorDashboard/vendor/create-store/CreateStorePreviewPanel";
import CreateStoreRejectedPanel from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreRejectedPanel";
import {
  useCreateStoreForm,
  type CreateStoreMode,
  type CreateStoreSeed,
} from "@/app/hooks/dashboard/useCreateStoreForm";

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
  The form of the Create store page (build notes 08). It holds the fields,
  the live preview and the button that sends the store for review; the same
  form is used again after a rejection.
*/
export default function CreateStoreForm({
  mode,
  seed,
  scenario,
  limitReached,
  rejectionReason,
  retryAt,
}: CreateStoreFormProps) {
  const form = useCreateStoreForm({ mode, seed, scenario, limitReached, retryAt });

  return (
    <>
      {mode === "rejected" && <CreateStoreRejectedPanel reason={rejectionReason} />}
      <form onSubmit={form.submit} noValidate className="flex flex-col gap-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <CreateStoreDetailsPanel form={form} />
            <CreateStoreLookPanel form={form} />
          </div>
          <CreateStorePreviewPanel form={form} />
        </div>
        <CreateStoreNextSteps />
        <CreateStoreGoodToKnow form={form} />
      </form>
      {form.unsavedDialog}
    </>
  );
}
