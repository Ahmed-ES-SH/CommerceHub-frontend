import type { ReactNode } from "react";
import AdminDemoStrip from "@/app/components/adminDashboard/shared/AdminDemoStrip";
import AdminPanelActions from "@/app/components/adminDashboard/shared/AdminPanelActions";
import AdminTopBarActions from "@/app/components/adminDashboard/shared/AdminTopBarActions";
import DashboardFrame from "@/app/components/global/DashboardFrame";
import DashboardRoleTag from "@/app/components/global/DashboardRoleTag";
import SessionWatch from "@/app/components/global/SessionWatch";
import { adminNavRows } from "@/app/helpers/dashboard/adminNavRows";
import { getAdminCounts } from "@/app/helpers/dashboard/getAdminCounts";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The frame of the admin dashboard (build notes 10), for platform admins only.
  The pages check the admin again themselves, because the frame stays in
  place while the admin moves between them.
*/
export default async function AdminFrame({ locale, children }: { locale: Locale; children: ReactNode }) {
  const me = await requirePlatformAdmin(locale);

  const t = getTranslations(locale, "adminFrame");
  const counts = await getAdminCounts();
  const nav = adminNavRows(
    locale,
    { ...t.nav, alertsOpen: (count) => formatMessage(t.alertsOpen, { count }) },
    counts,
  );

  return (
    <DashboardFrame
      locale={locale}
      labels={{ nav: t.frame.nav, menu: t.frame.menu, close: t.frame.close }}
      nav={nav}
      strip={<AdminDemoStrip />}
      menuCount={counts.alerts_open > 0 ? counts.alerts_open : undefined}
      menuCountLabel={formatMessage(t.menuAlertsOpen, { count: counts.alerts_open })}
      brand={<DashboardRoleTag label={t.admin} />}
      actions={<AdminTopBarActions locale={locale} />}
      panelExtra={<AdminPanelActions locale={locale} />}
    >
      <SessionWatch userId={me.id} />
      {children}
    </DashboardFrame>
  );
}
