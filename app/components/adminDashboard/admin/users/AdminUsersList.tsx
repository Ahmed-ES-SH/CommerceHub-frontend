import AdminUserRoleBadges from "@/app/components/adminDashboard/admin/users/AdminUserRoleBadges";
import AdminUserStoreCell from "@/app/components/adminDashboard/admin/users/AdminUserStoreCell";
import AdminUsersAvatar from "@/app/components/adminDashboard/admin/users/AdminUsersAvatar";
import LocalTime from "@/app/components/global/LocalTime";
import type { AdminUserListItem } from "@/app/helpers/dashboard/adminUsersView";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The users as blocks for phones and tablets: person, email, roles and store, orders and joined date. */
export default function AdminUsersList({
  locale,
  users,
  scenario,
}: {
  locale: Locale;
  users: AdminUserListItem[];
  scenario: string;
}) {
  const t = getTranslations(locale, "users").table;

  return (
    <ul aria-label={t.caption} className="divide-y divide-kerb-line lg:hidden">
      {users.map((user) => (
        <li key={user.id} className="flex flex-col gap-3 py-4">
          <div className="flex min-w-0 items-start gap-3.5">
            <AdminUsersAvatar />
            <div className="min-w-0 flex-1">
              <p className="text-[1rem] font-bold text-night-ink wrap-anywhere">
                <bdi>{user.name}</bdi>
              </p>
              <p className="text-[0.92rem] text-dusk-ink wrap-anywhere">
                <span className="sr-only">{t.email} </span>
                <bdi dir="ltr" className="break-all">{user.email}</bdi>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <AdminUserRoleBadges locale={locale} user={user} />
            <AdminUserStoreCell locale={locale} store={user.store} scenario={scenario} />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.9rem] text-dusk-ink">
            <span>
              <span className="font-semibold text-night-ink">{t.orders}</span>{" "}
              <span className="tnum">{formatNumber(user.orders_count, locale)}</span>
            </span>
            <span>
              <span className="font-semibold text-night-ink">{t.joined}</span>{" "}
              <LocalTime iso={user.joined_at} locale={locale} kind="date" className="whitespace-nowrap" />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
