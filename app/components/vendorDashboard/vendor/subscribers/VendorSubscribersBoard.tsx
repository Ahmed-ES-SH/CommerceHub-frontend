"use client";

import VendorSubscribersCount from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersCount";
import VendorSubscribersEmpty from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersEmpty";
import VendorSubscribersExport from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersExport";
import VendorSubscribersFile from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersFile";
import VendorSubscribersHeading from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersHeading";
import VendorSubscribersPanel from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersPanel";
import VendorSubscribersSignUp from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersSignUp";
import VendorSubscribersSteps from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersSteps";
import { useSubscribersExport } from "@/app/hooks/dashboard/useSubscribersExport";
import type { VendorSubscriberList } from "@/app/lib/dashboard/subscriberTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";

/*
  The subscribers page once the list is here (build notes 21). One component,
  because the button beside the title and the advice in the file panel share
  the export. On a phone the button stands under the number instead.
*/
export default function VendorSubscribersBoard({
  locale,
  list,
  storeStatus,
  scenario,
}: {
  locale: Locale;
  list: VendorSubscriberList;
  storeStatus: StoreStatus;
  scenario: string;
}) {
  const { store, newsletter, newest, meta } = list;
  const { status, exportFile, hasExported } = useSubscribersExport({
    locale,
    storeSlug: store.slug,
    scenario,
  });
  const signUp = (
    <VendorSubscribersSignUp
      locale={locale}
      store={store}
      newsletter={newsletter}
      suspended={storeStatus === "suspended"}
    />
  );

  if (meta.total === 0) {
    return (
      <>
        <VendorSubscribersHeading storeName={store.name} />
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[3fr_2fr]">
          <VendorSubscribersEmpty
            locale={locale}
            hasSection={newsletter !== null}
            storeStatus={storeStatus}
          />
          {newsletter && signUp}
        </div>
      </>
    );
  }

  return (
    <>
      <VendorSubscribersHeading
        storeName={store.name}
        action={
          <VendorSubscribersExport status={status} onExport={exportFile} className="max-sm:hidden" />
        }
      />
      <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-[7fr_13fr]">
        <VendorSubscribersCount locale={locale} total={meta.total} latestAt={newest[0].subscribed_at} />
        <VendorSubscribersExport status={status} onExport={exportFile} className="sm:hidden" />
        <VendorSubscribersSteps />
      </div>
      <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-[3fr_2fr]">
        <VendorSubscribersPanel locale={locale} list={list} scenario={scenario} />
        <div className="flex min-w-0 flex-col gap-6">
          {signUp}
          <VendorSubscribersFile locale={locale} newest={newest} hasExported={hasExported} />
        </div>
      </div>
    </>
  );
}
