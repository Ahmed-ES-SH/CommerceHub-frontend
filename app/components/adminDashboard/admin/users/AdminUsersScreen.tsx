import AdminUsersFailure from "@/app/components/adminDashboard/admin/users/AdminUsersFailure";
import AdminUsersHeading from "@/app/components/adminDashboard/admin/users/AdminUsersHeading";
import AdminUsersPanel from "@/app/components/adminDashboard/admin/users/AdminUsersPanel";
import { adminUsersAddress } from "@/app/helpers/dashboard/adminUsersAddress";
import { loadAdminUsers } from "@/app/helpers/dashboard/loadAdminUsers";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminUsersSearchParams = Promise<AdminAddress>;

/* Reads the role, search, sort and page from the URL, then loads the directory on the server. */
export default async function AdminUsersScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AdminUsersSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = adminUsersAddress(await searchParams);
  const load = await loadAdminUsers(address);

  return (
    <>
      <AdminUsersHeading locale={locale} hidesPeople={load.ok && load.list.hides_people} />
      {load.ok ? (
        <AdminUsersPanel locale={locale} list={load.list} address={address} />
      ) : (
        <AdminUsersFailure />
      )}
    </>
  );
}
