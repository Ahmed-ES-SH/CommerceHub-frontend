import { notFound } from "next/navigation";
import AdminStoreBoard from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreBoard";
import AdminStoreFailure from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreFailure";
import { getAdminStore } from "@/app/helpers/dashboard/getAdminStore";
import { hiddenPerson } from "@/app/helpers/dashboard/hidePeople";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminStoreSearchParams = Promise<AdminAddress>;

/* One store for the admin. A wrong address is the normal "Page not found"; a failed load is not. */
export default async function AdminStoreScreen({
  locale,
  storeId,
  searchParams,
}: {
  locale: Locale;
  storeId: string;
  searchParams: AdminStoreSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = await searchParams;
  let store: Awaited<ReturnType<typeof getAdminStore>>;
  try {
    store = await getAdminStore(storeId, address);
  } catch (error) {
    console.error(error);
    return <AdminStoreFailure />;
  }
  if (!store) notFound();

  const scenario = getMockScenario(address);
  const ownerHidden = scenario === "demo" && store.owner.email === hiddenPerson.email;

  return (
    <AdminStoreBoard
      key={store.id}
      locale={locale}
      store={store}
      scenario={scenario}
      ownerHidden={ownerHidden}
    />
  );
}
