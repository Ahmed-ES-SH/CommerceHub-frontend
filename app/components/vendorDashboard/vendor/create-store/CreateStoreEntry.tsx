import SessionWatch from "@/app/components/global/SessionWatch";
import CreateStoreScreen from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreScreen";
import { createStorePageData } from "@/app/helpers/dashboard/createStorePageData";
import { requireSignedIn } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";

/* Lets a signed-in person in to Create store, and reads what the page starts from. */
export default async function CreateStoreEntry({ locale }: { locale: Locale }) {
  const me = await requireSignedIn(locale);

  return (
    <>
      <SessionWatch userId={me.id} />
      <CreateStoreScreen locale={locale} pageData={createStorePageData()} />
    </>
  );
}
