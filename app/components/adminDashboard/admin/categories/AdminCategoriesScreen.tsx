import AdminCategoriesBoard from "@/app/components/adminDashboard/admin/categories/AdminCategoriesBoard";
import AdminCategoriesFailure from "@/app/components/adminDashboard/admin/categories/AdminCategoriesFailure";
import AdminCategoriesHeading from "@/app/components/adminDashboard/admin/categories/AdminCategoriesHeading";
import { getAdminCategories } from "@/app/helpers/dashboard/getAdminCategories";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { firstValue } from "@/app/helpers/global/firstValue";
import type { AdminAddress, AdminCategory } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminCategoriesSearchParams = Promise<AdminAddress>;

/* After a failed load only the title and one message are left: adding without the list could add a name twice. */
export default async function AdminCategoriesScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AdminCategoriesSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = await searchParams;
  let tree: AdminCategory[];
  try {
    tree = await getAdminCategories(address);
  } catch (error) {
    console.error(error);
    return (
      <>
        <AdminCategoriesHeading />
        <AdminCategoriesFailure />
      </>
    );
  }
  return <AdminCategoriesBoard locale={locale} serverTree={tree} q={firstValue(address.q).trim()} />;
}
