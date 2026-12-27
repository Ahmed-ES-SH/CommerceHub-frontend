import EmptyPanel from "@/app/components/global/EmptyPanel";
import AdminPayoutsBoard from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBoard";
import AdminPayoutsHeading from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsHeading";
import { adminPayoutsAddress } from "@/app/helpers/dashboard/adminPayoutsView";
import { loadAdminPayouts } from "@/app/helpers/dashboard/loadAdminPayouts";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminPayoutsSearchParams = Promise<AdminAddress>;

/* The title and the strip stand in every state. Before the first sale, one message follows them. */
export default async function AdminPayoutsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AdminPayoutsSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = adminPayoutsAddress(await searchParams);
  const load = await loadAdminPayouts(address);
  const t = getTranslations(locale, "payouts").none;

  return (
    <>
      <AdminPayoutsHeading locale={locale} />
      {load.ok && load.answer.balances.length === 0 ? (
        <EmptyPanel title={t.title} body={t.text} />
      ) : (
        <AdminPayoutsBoard
          locale={locale}
          answer={load.ok ? load.answer : null}
          storeAddress={address.store}
        />
      )}
    </>
  );
}
