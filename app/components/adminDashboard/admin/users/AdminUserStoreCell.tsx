import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import type { AdminUserStore } from "@/app/helpers/dashboard/adminUsersView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export default function AdminUserStoreCell({
  locale,
  store,
  scenario,
}: {
  locale: Locale;
  store: AdminUserStore | null;
  scenario: string;
}) {
  const t = getTranslations(locale, "users").table;

  if (!store) {
    return <span className="text-[0.94rem] text-dusk-ink">{t.noStore}</span>;
  }

  return (
    <Link
      href={withScenario(routes.admin.store(locale, store.id), scenario)}
      className="group inline-flex min-h-11 items-center gap-2.5"
    >
      <AdminStoreTile store={store} className="size-11 text-[0.86rem] font-bold" />
      <span className="text-[0.95rem] font-semibold text-awning-cobalt group-hover:underline">
        <bdi>{store.name}</bdi>
      </span>
    </Link>
  );
}
