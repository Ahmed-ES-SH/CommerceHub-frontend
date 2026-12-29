import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import ListFilterPills from "@/app/components/global/ListFilterPills";
import ListPagination from "@/app/components/global/ListPagination";
import ListSearchField from "@/app/components/global/ListSearchField";
import AdminUsersList from "@/app/components/adminDashboard/admin/users/AdminUsersList";
import AdminUsersNoMatch from "@/app/components/adminDashboard/admin/users/AdminUsersNoMatch";
import AdminUsersTable from "@/app/components/adminDashboard/admin/users/AdminUsersTable";
import type { AdminUsersAddress } from "@/app/helpers/dashboard/adminUsersAddress";
import { usersHref, type UserRole } from "@/app/helpers/dashboard/adminUsersView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminUsersList as AdminUsersListData } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

const FILTERS: (UserRole | null)[] = [null, "shopper", "owner", "admin"];

/* Users directory: one list frame with search, role pills, sortable table and numbered pages. */
export default function AdminUsersPanel({
  locale,
  list,
  address,
}: {
  locale: Locale;
  list: AdminUsersListData;
  address: AdminUsersAddress;
}) {
  const t = getTranslations(locale, "users");
  const { data: users, counts, meta } = list;
  const { q, role, sort } = address;

  return (
    <DashboardListFrame
      label={t.table.caption}
      toolbar={
        <>
          <ListSearchField
            action={routes.admin.users(locale)}
            label={t.search.label}
            placeholder={t.search.label}
            className="min-w-[16rem] flex-1 md:max-w-72"
          />
          <ListFilterPills
            label={t.filters.label}
            items={FILTERS.map((filter) => ({
              key: filter ?? "all",
              label: t.filters[filter ?? "all"],
              count: formatNumber(counts[filter ?? "all"], locale),
              href: usersHref(locale, { role: filter, q, sort }),
              current: filter === role,
            }))}
          />
          <p aria-live="polite" className="tnum ms-auto text-sm text-dusk-ink max-md:w-full max-md:text-end">
            {formatPlural(t.list.count, meta.total, locale)}
          </p>
        </>
      }
      pagination={
        users.length > 0 ? (
          <ListPagination
            current={meta.current_page}
            last={meta.last_page}
            hrefFor={(page) => usersHref(locale, { role, q, sort, page })}
            labels={{
              variant: "numbered",
              label: t.pagination.label,
              previous: t.pagination.previous,
              next: t.pagination.next,
              pageLabel: (page) => ({
                text: formatNumber(page, locale),
                ariaLabel: formatMessage(t.pagination.page, { page: formatNumber(page, locale) }),
              }),
            }}
            className="mt-0"
          />
        ) : undefined
      }
    >
      {users.length === 0 ? (
        <AdminUsersNoMatch locale={locale} q={q} role={role} sort={sort} matchCount={counts.all} />
      ) : (
        <>
          <AdminUsersTable locale={locale} users={users} role={role} q={q} sort={sort} />
          <AdminUsersList locale={locale} users={users} />
        </>
      )}
    </DashboardListFrame>
  );
}
