import Link from "next/link";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  A store's tile, name and web address. The name is the row's one real link;
  its ::after covers the nearest positioned ancestor, so the row or block
  that holds this must be "relative" to open the store wherever it is hit.
*/
export default function AdminStoreIdentity({
  locale,
  store,
  scenario,
}: {
  locale: Locale;
  store: AdminStoreRow;
  scenario: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3.5">
      <span
        aria-hidden="true"
        style={storeThemeStyle(store.theme)}
        className="grid size-12 flex-none place-items-center rounded-[10px] bg-store text-[0.95rem] font-bold text-store-on"
      >
        {store.initials}
      </span>
      <div className="flex min-w-0 flex-col">
        <Link
          href={withScenario(routes.admin.store(locale, store.id), scenario)}
          className="text-[1rem] font-bold text-night-ink after:absolute after:inset-0 hover:text-awning-cobalt"
        >
          <bdi>{store.name}</bdi>
        </Link>
        <span className="text-[0.85rem] break-all text-dusk-ink">
          <bdi dir="ltr">/s/{store.slug}</bdi>
        </span>
      </div>
    </div>
  );
}
