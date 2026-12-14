import EmptyPanel from "@/app/components/global/EmptyPanel";
import ListPagination from "@/app/components/global/ListPagination";
import AdminUsersList from "@/app/components/adminDashboard/admin/users/AdminUsersList";
import AdminUsersNoMatch from "@/app/components/adminDashboard/admin/users/AdminUsersNoMatch";
import AdminUsersSearch from "@/app/components/adminDashboard/admin/users/AdminUsersSearch";
import AdminUsersTable from "@/app/components/adminDashboard/admin/users/AdminUsersTable";
import { usersHref } from "@/app/helpers/dashboard/adminUsersView";
import type { AdminUsersAnswer } from "@/app/helpers/dashboard/getAdminUsers";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  Users directory: search in the URL (?q=), count, table on desktop,
  blocks on mobile, and compact pagination (build notes 13).
*/
export default function AdminUsersPanel({
  locale,
  usersPage,
  q,
  scenario,
}: {
  locale: Locale;
  usersPage: AdminUsersAnswer;
  q: string;
  scenario: string;
}) {
  const t = getTranslations(locale, "users");
  const { data: users, counts, meta } = usersPage;

  if (counts.people === 0 && !q) {
    return (
      <div className="order-2 lg:order-3 lg:col-span-3">
        <EmptyPanel title={t.none.title} body={t.none.text} />
      </div>
    );
  }

  const from = (meta.current_page - 1) * meta.per_page + 1;
  return (
    <section
      aria-labelledby="users-directory-title"
      className="order-2 flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4 lg:order-3 lg:col-span-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <AdminUsersSearch locale={locale} q={q} scenario={scenario} />
        <div className="sm:text-end">
          <h2
            id="users-directory-title"
            className="tnum font-heading text-[1.5rem] leading-none font-extrabold text-night-ink [font-stretch:115%]"
          >
            {formatPlural(t.list.count, meta.total, locale)}
          </h2>
          <p className="pt-1 text-[0.86rem] text-dusk-ink">{t.list.newestFirst}</p>
        </div>
      </div>

      {users.length === 0 ? (
        <AdminUsersNoMatch locale={locale} q={q} scenario={scenario} />
      ) : (
        <>
          <AdminUsersTable locale={locale} users={users} scenario={scenario} />
          <AdminUsersList locale={locale} users={users} scenario={scenario} />
          <ListPagination
            current={meta.current_page}
            last={meta.last_page}
            hrefFor={(page) => usersHref(locale, { q, page }, scenario)}
            labels={{
              variant: "compact",
              label: t.pagination.label,
              previous: t.pagination.previous,
              next: t.pagination.next,
              status: formatMessage(t.pagination.status, {
                from: formatNumber(from, locale),
                to: formatNumber(from + users.length - 1, locale),
                total: formatNumber(meta.total, locale),
              }),
            }}
          />
        </>
      )}
    </section>
  );
}
