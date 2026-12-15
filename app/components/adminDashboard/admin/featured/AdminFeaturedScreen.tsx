import AdminFeaturedBoard from "@/app/components/adminDashboard/admin/featured/AdminFeaturedBoard";
import AdminFeaturedFailure from "@/app/components/adminDashboard/admin/featured/AdminFeaturedFailure";
import AdminFeaturedHeading from "@/app/components/adminDashboard/admin/featured/AdminFeaturedHeading";
import { getAdminFeatured } from "@/app/helpers/dashboard/getAdminFeatured";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { AdminFeaturedData } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminFeaturedSearchParams = Promise<AdminAddress>;

export default async function AdminFeaturedScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AdminFeaturedSearchParams;
}) {
  const address = await searchParams;
  const q = firstValue(address.q).trim();
  let data: AdminFeaturedData;
  try {
    data = await getAdminFeatured({ ...address, q });
  } catch (error) {
    console.error(error);
    return (
      <>
        <AdminFeaturedHeading />
        <AdminFeaturedFailure />
      </>
    );
  }
  return (
    <>
      <AdminFeaturedHeading />
      <AdminFeaturedBoard locale={locale} server={data} q={q} scenario={getMockScenario(address)} />
    </>
  );
}
