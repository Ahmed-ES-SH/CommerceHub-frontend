import { redirect } from "next/navigation";
import SessionWatch from "@/app/components/global/SessionWatch";
import CreateStoreDemo from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreDemo";
import CreateStoreFailure from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreFailure";
import CreateStoreScreen from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreScreen";
import { getSellerStore } from "@/app/helpers/dashboard/getSellerStore";
import { rejectedStoreOf } from "@/app/helpers/dashboard/savedStore";
import { redirectToSignIn, requireSignedIn, SessionUnavailableError } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";
import type { Me } from "@/app/lib/global/me";
import { routes } from "@/app/lib/global/routes";

/* Null when Laravel didn't say who this is, which is not the same as signed out. */
async function signedInPerson(locale: Locale): Promise<Me | null> {
  try {
    return await requireSignedIn(locale);
  } catch (error) {
    if (error instanceof SessionUnavailableError) return null;
    throw error;
  }
}

/*
  Lets a signed-in person in to Create store, and decides from their real store
  what the page shows (build notes 08): the empty form without a store, "Fix
  and resend" with a rejected one, and otherwise Store settings. Without an
  answer about the store it shows neither form. The demo customer and admin
  can't open a store, so they read why instead.
*/
export default async function CreateStoreEntry({ locale }: { locale: Locale }) {
  const me = await signedInPerson(locale);
  if (me === null) return <CreateStoreFailure />;

  const result = await getSellerStore(locale);
  if (result.kind === "signedOut") return redirectToSignIn(locale);
  if (result.kind === "ok" && result.store.status !== "rejected") redirect(routes.vendor.settings(locale));

  const { demo_role: demoRole } = me;
  if (demoRole === "customer" || demoRole === "admin") {
    return (
      <>
        <SessionWatch userId={me.id} />
        <CreateStoreDemo locale={locale} who={demoRole} />
      </>
    );
  }

  return (
    <>
      <SessionWatch userId={me.id} />
      {result.kind === "unavailable" ? (
        <CreateStoreFailure />
      ) : (
        <CreateStoreScreen rejected={result.kind === "ok" ? rejectedStoreOf(result.store) : null} />
      )}
    </>
  );
}
