import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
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
  owner,
}: {
  locale: Locale;
  store: AdminStoreRow;
  scenario: string;
  owner?: string;
}) {
  const t = getTranslations(locale, "adminStores").table;
  const address = (
    <bdi dir="ltr">/s/{store.slug}</bdi>
  );

  return (
    <div className="flex min-w-0 items-center gap-3.5">
      <AdminStoreTile store={store} size={48} className="size-12" />
      <div className="flex min-w-0 flex-col">
        <Link
          href={withScenario(routes.admin.store(locale, store.id), scenario)}
          className="text-[1rem] font-bold text-night-ink after:absolute after:inset-0 hover:text-awning-cobalt"
        >
          <bdi>{store.name}</bdi>
        </Link>
        {store.status === "active" ? (
          <Link
            href={withScenario(routes.store(locale, store.slug), scenario)}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-block w-fit text-[0.85rem] leading-snug break-all text-awning-cobalt hover:underline after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']"
          >
            {address}
            <span className="sr-only"> {t.opensInNewTab}</span>
          </Link>
        ) : (
          <span className="text-[0.85rem] leading-snug break-all text-dusk-ink">{address}</span>
        )}
        {owner && (
          <p className="text-[0.9rem] leading-snug text-night-ink">
            <span className="sr-only">{t.owner} </span>
            <bdi>{owner}</bdi>
          </p>
        )}
      </div>
    </div>
  );
}
