import { KeyRound, Store } from "lucide-react";
import type { AdminUsersAnswer } from "@/app/helpers/dashboard/getAdminUsers";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* Dark summary card with the total people, store owners, and platform admins. */
export default function AdminUsersCounts({
  locale,
  counts,
}: {
  locale: Locale;
  counts: AdminUsersAnswer["counts"];
}) {
  const t = getTranslations(locale, "users").overview;
  const metrics = [
    {
      id: "owners",
      count: counts.store_owners,
      label: formatPlural(t.storeOwners, counts.store_owners, locale),
      icon: Store,
    },
    {
      id: "admins",
      count: counts.admins,
      label: formatPlural(t.admins, counts.admins, locale),
      icon: KeyRound,
    },
  ];

  return (
    <div className="order-1 flex h-full flex-col justify-center gap-7 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-5 lg:order-1 lg:col-span-1">
      <div>
        <p className="tnum font-heading text-[4.2rem] leading-none font-extrabold text-canvas-white [font-stretch:118%]">
          {formatNumber(counts.people, locale)}
        </p>
        <p className="pt-2 text-[1.05rem] font-semibold text-ink-light">
          {formatPlural(t.people, counts.people, locale)}
        </p>
      </div>

      <div className="flex flex-col gap-5 border-t border-ink-rule pt-5">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.id} className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="inline-flex size-12 flex-none items-center justify-center rounded-full bg-ink-raised text-canvas-white"
              >
                <Icon className="size-6" aria-hidden="true" focusable="false" />
              </span>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="tnum font-heading text-[2.1rem] leading-none font-extrabold text-canvas-white [font-stretch:115%]">
                  {formatNumber(metric.count, locale)}
                </span>
                <span className="text-[1rem] font-semibold text-ink-light">{metric.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
