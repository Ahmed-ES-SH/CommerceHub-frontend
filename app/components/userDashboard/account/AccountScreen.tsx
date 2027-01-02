import SessionWatch from "@/app/components/global/SessionWatch";
import AccountAwning from "@/app/components/userDashboard/account/AccountAwning";
import AccountPanels from "@/app/components/userDashboard/account/AccountPanels";
import { getAccountPageData } from "@/app/helpers/dashboard/getAccountPageData";
import { requireSignedIn } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";

/* Loads what the page shows around the forms, and lays out the awning and the panels (build notes 17). */
export default async function AccountScreen({ locale }: { locale: Locale }) {
  const me = await requireSignedIn(locale);
  const data = await getAccountPageData(me.store?.slug ?? null);

  return (
    <main id="main" className="flex-1">
      <SessionWatch userId={me.id} />
      <AccountAwning locale={locale} />
      <div className="site-wrap pt-12 pb-12">
        <AccountPanels locale={locale} data={data} />
      </div>
    </main>
  );
}
