import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import type { AdminPayoutStore } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* A store's tile and name, which open its details page. */
export default function AdminPayoutStoreLink({
  locale,
  store,
  scenario,
}: {
  locale: Locale;
  store: AdminPayoutStore;
  scenario: string;
}) {
  return (
    <Link
      href={withScenario(routes.admin.store(locale, store.id), scenario)}
      className="inline-flex min-h-11 min-w-0 items-center gap-3 font-bold text-night-ink hover:text-awning-cobalt"
    >
      <AdminStoreTile store={store} className="size-11 text-[0.9rem] font-bold" />
      <bdi className="min-w-0 wrap-break-word">{store.name}</bdi>
    </Link>
  );
}
