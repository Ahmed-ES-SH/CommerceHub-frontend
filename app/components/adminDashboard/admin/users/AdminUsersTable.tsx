import AdminUserRoleBadges from "@/app/components/adminDashboard/admin/users/AdminUserRoleBadges";
import AdminUserStoreCell from "@/app/components/adminDashboard/admin/users/AdminUserStoreCell";
import AdminUsersAvatar from "@/app/components/adminDashboard/admin/users/AdminUsersAvatar";
import LocalTime from "@/app/components/global/LocalTime";
import SortableColumnHeader from "@/app/components/global/SortableColumnHeader";
import {
  nextUserSort,
  userSortDirection,
  usersHref,
  type AdminUserListItem,
  type UserRole,
  type UserSort,
} from "@/app/helpers/dashboard/adminUsersView";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

export type AdminUserRowsProps = {
  locale: Locale;
  users: AdminUserListItem[];
  role: UserRole | null;
  q: string;
  sort: UserSort | null;
  scenario: string;
};

const head = "px-3 text-start text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";

/* The users as a fixed-column table for wide screens. Smaller ones read the same rows as blocks. */
export default function AdminUsersTable({ locale, users, role, q, sort, scenario }: AdminUserRowsProps) {
  const t = getTranslations(locale, "users").table;
  const sortHref = (key: "name" | "joined") =>
    usersHref(locale, { role, q, sort: nextUserSort(sort, key) }, scenario);

  return (
    <div className="hidden lg:block">
      <table className="w-full table-fixed border-collapse text-start">
        <caption className="sr-only">{t.caption}</caption>
        <colgroup>
          <col className="w-[21%]" />
          <col className="w-[25%]" />
          <col className="w-[28%]" />
          <col className="w-[10%]" />
          <col className="w-[16%]" />
        </colgroup>
        <thead>
          <tr className="h-11">
            <SortableColumnHeader
              label={t.name}
              href={sortHref("name")}
              direction={userSortDirection(sort, "name")}
              className="ps-0"
            />
            <th scope="col" className={head}>{t.email}</th>
            <th scope="col" className={head}>{t.roles}</th>
            <th scope="col" className={cn(head, "text-end")}>{t.orders}</th>
            <SortableColumnHeader
              label={t.joined}
              href={sortHref("joined")}
              direction={userSortDirection(sort, "joined")}
              align="start"
              className="pe-0"
            />
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {users.map((user) => (
            <tr key={user.id} className="h-[60px] transition-colors duration-150 hover:bg-pavement/50">
              <td className="py-2 pe-3 ps-0">
                <div className="flex min-w-0 items-center gap-3">
                  <AdminUsersAvatar />
                  <span className="min-w-0 text-[0.98rem] font-bold text-night-ink wrap-anywhere">
                    <bdi>{user.name}</bdi>
                  </span>
                </div>
              </td>
              <td className="px-3 py-2 text-[0.9rem] text-dusk-ink">
                <bdi dir="ltr" className="break-all">{user.email}</bdi>
              </td>
              <td className="px-3 py-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <AdminUserRoleBadges locale={locale} user={user} />
                  <AdminUserStoreCell locale={locale} store={user.store} scenario={scenario} />
                </div>
              </td>
              <td className="px-3 py-2 text-end tnum text-[0.95rem] text-night-ink">
                {formatNumber(user.orders_count, locale)}
              </td>
              <td className="py-2 ps-3 pe-0 text-start text-[0.9rem] text-dusk-ink">
                <LocalTime iso={user.joined_at} locale={locale} kind="date" className="whitespace-nowrap" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
