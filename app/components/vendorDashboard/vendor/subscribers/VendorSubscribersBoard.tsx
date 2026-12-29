"use client";

import VendorSubscribersEmpty from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersEmpty";
import VendorSubscribersExport from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersExport";
import VendorSubscribersFile from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersFile";
import VendorSubscribersHeading from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersHeading";
import VendorSubscribersPanel from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersPanel";
import VendorSubscribersSignUp from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersSignUp";
import VendorSubscribersSteps from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersSteps";
import { useSubscribersExport } from "@/app/hooks/dashboard/useSubscribersExport";
import type { PublishedNewsletter, VendorSubscriberList } from "@/app/lib/dashboard/subscriberTypes";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";

/*
  The subscribers page once the list is here (build notes 21). The export
  lives here, because the button in the heading, the steps panel and the
  file panel share it. The layout is one column on phones and two from xl:
  the list then the file at the start, the steps then the sign-up at the end.
*/
export default function VendorSubscribersBoard({
  locale,
  list,
  q,
  store,
  storeStatus,
  newsletter,
}: {
  locale: Locale;
  list: VendorSubscriberList;
  q: string;
  store: StoreCard;
  storeStatus: StoreStatus;
  newsletter: PublishedNewsletter | null;
}) {
  const { total, latest_at } = list;
  const { status, exportFile, hasExported } = useSubscribersExport({ locale, storeSlug: store.slug });
  const signUp = (
    <VendorSubscribersSignUp
      locale={locale}
      store={store}
      newsletter={newsletter}
      suspended={storeStatus === "suspended"}
    />
  );

  if (total === 0) {
    return (
      <>
        <VendorSubscribersHeading locale={locale} storeName={store.name} latestAt={latest_at} />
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
        locale={locale}
        storeName={store.name}
        total={total}
        latestAt={latest_at}
        action={<VendorSubscribersExport status={status} onExport={exportFile} />}
      />
      <div className="grid grid-cols-1 items-start gap-x-6 gap-y-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex min-w-0 flex-col gap-6">
          <VendorSubscribersPanel locale={locale} list={list} q={q} />
          <VendorSubscribersFile hasExported={hasExported} />
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          <VendorSubscribersSteps />
          {signUp}
        </div>
      </div>
    </>
  );
}
