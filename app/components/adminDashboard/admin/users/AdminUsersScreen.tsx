import AdminUsersCounts from "@/app/components/adminDashboard/admin/users/AdminUsersCounts";
import AdminUsersFailure from "@/app/components/adminDashboard/admin/users/AdminUsersFailure";
import AdminUsersHeading from "@/app/components/adminDashboard/admin/users/AdminUsersHeading";
import AdminUsersOwners from "@/app/components/adminDashboard/admin/users/AdminUsersOwners";
import AdminUsersPanel from "@/app/components/adminDashboard/admin/users/AdminUsersPanel";
import { getAdminUsers, type AdminUsersAnswer } from "@/app/helpers/dashboard/getAdminUsers";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminUsersSearchParams = Promise<AdminAddress>;

/*
  Reads the search term and page from the URL, loads users on the server,
  and reorders the three sections on mobile so the list precedes the owners.
*/
export default async function AdminUsersScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AdminUsersSearchParams;
}) {
  const address = await searchParams;
  const scenario = getMockScenario(address);
  const q = firstValue(address.q).trim();

  let usersPage: AdminUsersAnswer;
  try {
    usersPage = await getAdminUsers({ ...address, q, page: firstValue(address.page) });
  } catch (error) {
    console.error(error);
    return (
      <>
        <AdminUsersHeading locale={locale} scenario={scenario} />
        <AdminUsersFailure />
      </>
    );
  }

  return (
    <>
      <AdminUsersHeading locale={locale} scenario={scenario} />
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        <AdminUsersCounts locale={locale} counts={usersPage.counts} />
        <AdminUsersOwners locale={locale} owners={usersPage.owners} scenario={scenario} />
        <AdminUsersPanel locale={locale} usersPage={usersPage} q={q} scenario={scenario} />
      </div>
    </>
  );
}
