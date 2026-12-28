import AdminFeaturedBoard from "@/app/components/adminDashboard/admin/featured/AdminFeaturedBoard";
import AdminFeaturedFailure from "@/app/components/adminDashboard/admin/featured/AdminFeaturedFailure";
import AdminFeaturedHeading from "@/app/components/adminDashboard/admin/featured/AdminFeaturedHeading";
import { getAdminFeatured } from "@/app/helpers/dashboard/getAdminFeatured";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import type { AdminFeaturedLists } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

export default async function AdminFeaturedScreen({ locale }: { locale: Locale }) {
  await requirePlatformAdmin(locale);
  let lists: AdminFeaturedLists;
  try {
    lists = await getAdminFeatured(locale);
  } catch (error) {
    console.error(error);
    return (
      <>
        <AdminFeaturedHeading />
        <AdminFeaturedFailure />
      </>
    );
  }
  return <AdminFeaturedBoard locale={locale} lists={lists} />;
}
