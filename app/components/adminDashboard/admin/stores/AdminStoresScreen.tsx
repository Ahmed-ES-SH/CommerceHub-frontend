import { Suspense } from "react";
import AdminStoresHeading from "@/app/components/adminDashboard/admin/stores/AdminStoresHeading";
import AdminStoresLoading from "@/app/components/adminDashboard/admin/stores/AdminStoresLoading";
import AdminStoresPanel from "@/app/components/adminDashboard/admin/stores/AdminStoresPanel";
import AdminStoresQueue from "@/app/components/adminDashboard/admin/stores/AdminStoresQueue";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { firstValue } from "@/app/helpers/global/firstValue";
import type { Locale } from "@/app/lib/global/locales";

export type AdminStoresSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The status, the search word, the sort and the page come from the address.
  The queue and the list load apart, so one that fails or is slow never hides
  the other, and the queue never follows the filters.
*/
export default async function AdminStoresScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AdminStoresSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = await searchParams;
  const q = firstValue(address.q).trim();

  return (
    <>
      <AdminStoresHeading locale={locale} />
      <Suspense fallback={<AdminStoresLoading locale={locale} part="queue" />}>
        <AdminStoresQueue locale={locale} />
      </Suspense>
      <Suspense fallback={<AdminStoresLoading locale={locale} part="list" />}>
        <AdminStoresPanel locale={locale} address={address} q={q} />
      </Suspense>
    </>
  );
}
