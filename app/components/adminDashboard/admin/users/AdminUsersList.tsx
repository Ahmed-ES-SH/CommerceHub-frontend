import AdminUserRoleBadges from "@/app/components/adminDashboard/admin/users/AdminUserRoleBadges";
import AdminUserStoreCell from "@/app/components/adminDashboard/admin/users/AdminUserStoreCell";
import type { AdminUserRowsProps } from "@/app/components/adminDashboard/admin/users/AdminUsersTable";
import LocalTime from "@/app/components/global/LocalTime";
import { getTranslations } from "@/app/helpers/global/getTranslations";

/*
  Users as blocks for phones and tablets (build notes 13): name, wrapping
  email, role badges, store link (or "No store"), and joined date.
*/
export default function AdminUsersList({ locale, users, scenario }: AdminUserRowsProps) {
  const t = getTranslations(locale, "users").table;

  return (
    <ul aria-label={t.caption} className="divide-y divide-kerb-line border-t border-kerb-line lg:hidden">
      {users.map((user) => (
        <li key={user.id} className="flex flex-col gap-3 py-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <span
              aria-hidden="true"
              className="grid size-12 flex-none place-items-center rounded-full bg-awning-mist text-[0.95rem] font-bold text-night-ink"
            >
              {user.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[1rem] font-bold text-night-ink">
                <bdi>{user.name}</bdi>
              </p>
              <p className="text-[0.92rem] text-dusk-ink">
                <span className="sr-only">{t.email} </span>
                <bdi dir="ltr" className="break-all">{user.email}</bdi>
              </p>
            </div>
          </div>
          <AdminUserRoleBadges locale={locale} user={user} />
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <AdminUserStoreCell locale={locale} store={user.store} scenario={scenario} />
            <span className="text-[0.92rem] text-dusk-ink">
              <span className="sr-only">{t.joined} </span>
              <LocalTime iso={user.joined_at} locale={locale} kind="date" className="whitespace-nowrap" />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
