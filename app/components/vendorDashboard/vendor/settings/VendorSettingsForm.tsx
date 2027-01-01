"use client";

import { CircleAlert, Lock } from "lucide-react";
import VendorSettingsBar from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsBar";
import VendorSettingsDeleteDialog from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsDeleteDialog";
import VendorSettingsDeletePanel from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsDeletePanel";
import VendorSettingsDetailsPanel from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsDetailsPanel";
import VendorSettingsHistory from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsHistory";
import VendorSettingsLogoPanel from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsLogoPanel";
import VendorSettingsPreviews from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsPreviews";
import VendorSettingsStatusPanel from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsStatusPanel";
import VendorSettingsStatusRow from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsStatusRow";
import { mapTheme } from "@/app/helpers/website/catalogMappers";
import useVendorSettingsForm from "@/app/hooks/dashboard/useVendorSettingsForm";
import useVendorStoreDelete from "@/app/hooks/dashboard/useVendorStoreDelete";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ApiStoreHistoryEntry, ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";

type VendorSettingsFormProps = {
  store: ApiVendorStore;
  history: ApiStoreHistoryEntry[];
  /** The signed-in account is a shared demo account. */
  isDemo: boolean;
  /** It is the demo seller's login. */
  demoSeller: boolean;
  /** Create store sent the store, but not its logo, and the store has none. */
  logoFailed: boolean;
};

/*
  Store settings (build notes 8): the details and the logo, where shoppers see
  them, the store's status and how it changed, Delete store and the bar that
  saves. A suspended store is read-only and can't be deleted; a rejected one is
  fixed on Create store. The dialogs stay outside the form, because the delete
  dialog holds a form of its own.
*/
export default function VendorSettingsForm({
  store,
  history,
  isDemo,
  demoSeller,
  logoFailed,
}: VendorSettingsFormProps) {
  const t = useTranslation("storeSettings");
  const state = useVendorSettingsForm(store, logoFailed);
  const deletion = useVendorStoreDelete(store, isDemo);
  const { status, readOnly, saved } = state;
  const suspended = status === "suspended";
  const look = mapTheme(store.theme);

  return (
    <>
      <form noValidate onSubmit={state.submit} className="flex min-w-0 flex-col gap-6">
        {readOnly && (
          <p className="flex items-start gap-2.5 text-[0.95rem] font-semibold text-night-ink">
            <Lock className="mt-0.5 size-5 flex-none" aria-hidden="true" focusable="false" />
            <span>{suspended ? t.details.readOnly : t.details.readOnlyRejected}</span>
          </p>
        )}
        {state.logoMissing && (
          <p role="alert" className="flex items-start gap-2.5 rounded-2xl border-[1.5px] border-error-brick bg-canvas-white p-4 text-[0.95rem] font-semibold">
            <CircleAlert className="mt-0.5 size-5 flex-none text-error-brick" aria-hidden="true" focusable="false" />
            <span>{t.logoMissing}</span>
          </p>
        )}
        <div className="grid items-start gap-6 lg:grid-cols-3">
          {/* Locked during a save too: the saved values replace the fields when the answer comes. */}
          <VendorSettingsDetailsPanel
            state={state}
            slug={store.slug}
            readOnly={readOnly || state.busy}
            nameIsPublic={status === "active"}
          />
          <VendorSettingsLogoPanel
            state={state}
            color={look.primary_color}
            readOnly={readOnly}
            demoSeller={demoSeller}
          />
        </div>
        <VendorSettingsPreviews state={state} look={look} productCount={store.product_count} />
        {status === "active" || status === "pending" ? (
          <VendorSettingsStatusRow status={status} approvedAt={store.reviewed_at} />
        ) : (
          <VendorSettingsStatusPanel status={status} reason={store.status_reason} />
        )}
        <VendorSettingsHistory history={history} />
        {!suspended && <VendorSettingsDeletePanel deletion={deletion} storeName={saved.name} />}
        <VendorSettingsBar state={state} readOnly={readOnly} />
      </form>
      <VendorSettingsDeleteDialog
        deletion={deletion}
        storeName={saved.name}
        slug={store.slug}
        productCount={store.product_count}
      />
      {state.unsavedDialog}
    </>
  );
}
