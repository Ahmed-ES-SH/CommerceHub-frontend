import AdminUserRoleBadges from "@/app/components/adminDashboard/admin/users/AdminUserRoleBadges";
import AdminUserStoreCell from "@/app/components/adminDashboard/admin/users/AdminUserStoreCell";
import LocalTime from "@/app/components/global/LocalTime";
import type { AdminUserListItem } from "@/app/helpers/dashboard/adminUsersView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

export type AdminUserRowsProps = {
  locale: Locale;
  users: AdminUserListItem[];
  scenario: string;
};

const head = "px-3 py-2 text-start text-[0.86rem] font-semibold whitespace-nowrap text-dusk-ink";

export default function AdminUsersTable({ locale, users, scenario }: AdminUserRowsProps) {
  const t = getTranslations(locale, "users").table;

  return (
    <div className="hidden overflow-x-auto lg:block">
      <table className="w-full border-collapse text-start">
        <caption className="sr-only">{t.caption}</caption>
        <thead>
          <tr className="h-11 bg-pavement">
            <th scope="col" className={cn(head, "rounded-s-lg ps-4")}>{t.name}</th>
            <th scope="col" className={head}>{t.email}</th>
            <th scope="col" className={head}>{t.roles}</th>
            <th scope="col" className={head}>{t.store}</th>
            <th scope="col" className={cn(head, "rounded-e-lg pe-4 text-end")}>{t.joined}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {users.map((user) => (
            <tr key={user.id} className="h-[76px] transition-colors duration-150 hover:bg-pavement/40">
              <td className="py-2.5 ps-4 pe-3">
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="grid size-12 flex-none place-items-center rounded-full bg-awning-mist text-[0.95rem] font-bold text-night-ink"
                  >
                    {user.initials}
                  </span>
                  <span className="text-[1rem] font-bold text-night-ink">
                    <bdi>{user.name}</bdi>
                  </span>
                </div>
              </td>
              <td className="px-3 py-2.5 text-[0.94rem] text-dusk-ink">
                <bdi dir="ltr" className="break-all">{user.email}</bdi>
              </td>
              <td className="px-3 py-2.5">
                <AdminUserRoleBadges locale={locale} user={user} />
              </td>
              <td className="px-3 py-2.5">
                <AdminUserStoreCell locale={locale} store={user.store} scenario={scenario} />
              </td>
              <td className="py-2.5 ps-3 pe-4 text-end text-[0.92rem] text-dusk-ink">
                <LocalTime iso={user.joined_at} locale={locale} kind="date" className="whitespace-nowrap" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
