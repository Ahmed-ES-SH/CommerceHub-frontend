import StoreUnavailableAwning from "@/app/components/website/shared/StoreUnavailableAwning";
import StoreUnavailablePanel from "@/app/components/website/shared/StoreUnavailablePanel";
import StoreUnavailableShop from "@/app/components/website/shared/StoreUnavailableShop";
import StoreUnavailableStores from "@/app/components/website/shared/StoreUnavailableStores";
import { getStores } from "@/app/helpers/website/getStores";
import type { Locale } from "@/app/lib/global/locales";

type StoreUnavailablePageProps = {
  locale: Locale;
  /** The name of the suspended store. */
  name: string;
};

/** At most six stores stand open on the street (build notes 15). */
const OPEN_STORES = 6;

/*
  Store unavailable (build notes 15): the shutter is already down, the
  store's own goods, photos and sections are not shown, and no reason is
  given, not even to the store's owner. The other stores on the street
  stand there instead.
*/
export default async function StoreUnavailablePage({ locale, name }: StoreUnavailablePageProps) {
  const open = await getStores();

  return (
    <main id="main" className="flex-1">
      <StoreUnavailableAwning locale={locale} name={name} />
      <div className="site-wrap flex flex-col gap-14 pt-12 pb-14">
        <StoreUnavailableShop locale={locale} name={name} />
        <StoreUnavailableStores locale={locale} stores={open?.data.slice(0, OPEN_STORES) ?? []} />
        <StoreUnavailablePanel locale={locale} />
      </div>
    </main>
  );
}
