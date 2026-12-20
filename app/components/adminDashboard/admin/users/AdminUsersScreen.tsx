import AdminUsersFailure from "@/app/components/adminDashboard/admin/users/AdminUsersFailure";
import AdminUsersHeading from "@/app/components/adminDashboard/admin/users/AdminUsersHeading";
import AdminUsersPanel from "@/app/components/adminDashboard/admin/users/AdminUsersPanel";
import { userRole, userSort } from "@/app/helpers/dashboard/adminUsersView";
import { getAdminUsers, type AdminUsersAnswer } from "@/app/helpers/dashboard/getAdminUsers";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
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
  const address = await searchParams;
  const scenario = getMockScenario(address);
  const q = firstValue(address.q).trim();
  const role = userRole(firstValue(address.role));
  const sort = userSort(firstValue(address.sort));

  let usersPage: AdminUsersAnswer;
  try {
    usersPage = await getAdminUsers({
      ...address,
      q,
      role: role ?? undefined,
      sort: sort ?? undefined,
      page: firstValue(address.page),
    });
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
      <AdminUsersPanel locale={locale} usersPage={usersPage} q={q} role={role} sort={sort} scenario={scenario} />
    </>
  );
}
