"use client";

import { Lock } from "lucide-react";
import VendorSettingsBar from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsBar";
import VendorSettingsDeleteDialog from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsDeleteDialog";
import VendorSettingsDeletePanel from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsDeletePanel";
import VendorSettingsDetailsPanel from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsDetailsPanel";
import VendorSettingsImagesPanel from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsImagesPanel";
import VendorSettingsPreviews from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsPreviews";
import VendorSettingsStatusPanel from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsStatusPanel";
import VendorSettingsStatusRow from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsStatusRow";
import useVendorSettingsForm from "@/app/hooks/dashboard/useVendorSettingsForm";
import useVendorStoreDelete from "@/app/hooks/dashboard/useVendorStoreDelete";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorStoreSettings } from "@/app/lib/dashboard/vendorTypes";

/*
  Store settings (build notes 8): the details and the images, where shoppers
  see them, the store's status, Delete store and the bar that saves. A
  suspended store is read-only and can't be deleted; a rejected one is fixed
  on Create store. The dialogs stay outside the form, because the delete
  dialog holds a form of its own.
*/
export default function VendorSettingsForm({
  settings,
  scenario,
}: {
  settings: VendorStoreSettings;
  scenario: string;
}) {
  const t = useTranslation("storeSettings.details");
  const state = useVendorSettingsForm(settings, scenario);
  const deletion = useVendorStoreDelete(settings, scenario);
  const shown: VendorStoreSettings = state.suspendedByServer ? { ...settings, status: "suspended" } : settings;
  const { status } = shown;
  const suspended = status === "suspended";
  const readOnly = suspended || status === "rejected";

  return (
    <>
      <form noValidate onSubmit={state.submit} className="flex min-w-0 flex-col gap-6">
        {readOnly && (
          <p className="flex items-start gap-2.5 text-[0.95rem] font-semibold text-night-ink">
            <Lock className="mt-0.5 size-5 flex-none" aria-hidden="true" focusable="false" />
            <span>{suspended ? t.readOnly : t.readOnlyRejected}</span>
          </p>
        )}
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {/* Locked during a save too: the saved values replace the fields when the answer comes. */}
          <VendorSettingsDetailsPanel
            state={state}
            slug={settings.slug}
            readOnly={readOnly || state.busy}
            nameIsPublic={status === "active"}
          />
          <VendorSettingsImagesPanel state={state} color={settings.theme.primary_color} readOnly={readOnly} />
        </div>
        <VendorSettingsPreviews settings={shown} state={state} />
        {status === "active" || status === "pending" ? (
          <VendorSettingsStatusRow status={status} approvedAt={shown.approved_at} />
        ) : (
          <VendorSettingsStatusPanel status={status} reason={shown.reason} />
        )}
        {!suspended && <VendorSettingsDeletePanel deletion={deletion} storeName={state.saved.name} />}
        <VendorSettingsBar state={state} readOnly={readOnly} />
      </form>
      <VendorSettingsDeleteDialog deletion={deletion} storeName={state.saved.name} slug={settings.slug} />
      {state.unsavedDialog}
    </>
  );
}
