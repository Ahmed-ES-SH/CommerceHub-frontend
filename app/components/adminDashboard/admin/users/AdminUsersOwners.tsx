import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import type { AdminUsersAnswer } from "@/app/helpers/dashboard/getAdminUsers";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  Up to twelve newest stores and their owners (build notes 13). On mobile
  this sits below the list in two columns; on desktop it sits beside the counts.
*/
export default function AdminUsersOwners({
  locale,
  owners,
  scenario,
}: {
  locale: Locale;
  owners: AdminUsersAnswer["owners"];
  scenario: string;
}) {
  const t = getTranslations(locale, "users").owners;

  return (
    <section
      aria-labelledby="users-owners-title"
      className="order-3 flex h-full min-w-0 flex-col justify-between gap-4 rounded-2xl bg-awning-mist p-6 text-night-ink max-sm:p-4 lg:order-2 lg:col-span-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2
          id="users-owners-title"
          className="font-heading text-[1.35rem] leading-tight font-extrabold text-night-ink [font-stretch:120%]"
        >
          {t.title}
        </h2>
        {owners.total > owners.data.length && (
          <Link
            href={withScenario(routes.admin.stores(locale), scenario)}
            className="inline-flex min-h-11 items-center text-[0.95rem] font-bold text-awning-cobalt underline underline-offset-4 hover:text-awning-cobalt-deep"
          >
            {t.seeAll}
          </Link>
        )}
      </div>

      {owners.data.length === 0 ? (
        <div className="flex flex-1 items-center rounded-xl border-2 border-dashed border-night-ink/20 bg-canvas-white/60 p-6">
          <p className="text-[1rem] font-semibold text-dusk-ink">{t.empty}</p>
        </div>
      ) : (
        <ul className="grid flex-1 grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-3">
          {owners.data.map((owner) => (
            <li
              key={owner.store.id}
              className="relative flex min-w-0 items-center gap-2.5 rounded-xl bg-canvas-white p-2.5 transition-colors duration-150 hover:bg-pavement/40 sm:gap-3 sm:p-3"
            >
              <AdminStoreTile
                store={owner.store}
                className="size-10 font-heading text-[0.9rem] font-extrabold sm:size-12 sm:text-[1.05rem]"
              />
              <div className="min-w-0">
                <Link
                  href={withScenario(routes.admin.store(locale, owner.store.id), scenario)}
                  className="block text-[0.9rem] leading-tight font-bold text-night-ink after:absolute after:inset-0 hover:text-awning-cobalt sm:text-[0.94rem]"
                >
                  <bdi>{owner.store.name}</bdi>
                </Link>
                <p className="pt-0.5 text-[0.8rem] text-dusk-ink sm:text-[0.82rem]">
                  <bdi>{owner.owner_name}</bdi>
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
