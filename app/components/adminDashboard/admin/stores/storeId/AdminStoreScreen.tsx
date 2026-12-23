import { notFound } from "next/navigation";
import AdminStoreBoard from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreBoard";
import AdminStoreFailure from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreFailure";
import { getAdminStore } from "@/app/helpers/dashboard/getAdminStore";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";

/* One store for the admin. A wrong address is the normal "Page not found"; a failed load is not. */
export default async function AdminStoreScreen({ locale, storeId }: { locale: Locale; storeId: string }) {
  await requirePlatformAdmin(locale);
  let store: Awaited<ReturnType<typeof getAdminStore>>;
  try {
    store = await getAdminStore(storeId);
  } catch (error) {
    console.error(error);
    return <AdminStoreFailure />;
  }
  if (!store) notFound();

  return <AdminStoreBoard key={store.id} locale={locale} store={store} />;
}
