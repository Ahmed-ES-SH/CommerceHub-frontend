import { Suspense, type ReactNode } from "react";
import AdminAlertsBadge from "@/app/components/adminDashboard/shared/AdminAlertsBadge";
import AdminDemoStrip from "@/app/components/adminDashboard/shared/AdminDemoStrip";
import AdminPanelActions from "@/app/components/adminDashboard/shared/AdminPanelActions";
import AdminTopBarActions from "@/app/components/adminDashboard/shared/AdminTopBarActions";
import DashboardFrame from "@/app/components/global/DashboardFrame";
import DashboardRoleTag from "@/app/components/global/DashboardRoleTag";
import SessionWatch from "@/app/components/global/SessionWatch";
import { adminNavRows } from "@/app/helpers/dashboard/adminNavRows";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The frame of the admin dashboard (build notes 10), for platform admins only.
  The pages check the admin again themselves, because the frame stays in
  place while the admin moves between them. The number of open alerts in the
  menu waits in its own Suspense, so it never holds up the frame. It is read
  again with the frame: on a full load, and on the router.refresh() that
  follows a change, such as resolving an alert.
*/
export default async function AdminFrame({ locale, children }: { locale: Locale; children: ReactNode }) {
  const me = await requirePlatformAdmin(locale);

  const t = getTranslations(locale, "adminFrame");
  const openAlertsBadge = (place: "menuRow" | "menuButton") => (
    <Suspense fallback={null}>
      <AdminAlertsBadge locale={locale} place={place} />
    </Suspense>
  );

  return (
    <DashboardFrame
      locale={locale}
      labels={{ nav: t.frame.nav, menu: t.frame.menu, close: t.frame.close }}
      nav={adminNavRows(locale, t.nav, openAlertsBadge("menuRow"))}
      menuBadge={openAlertsBadge("menuButton")}
      strip={<AdminDemoStrip />}
      brand={<DashboardRoleTag label={t.admin} />}
      actions={<AdminTopBarActions locale={locale} />}
      panelExtra={<AdminPanelActions locale={locale} />}
    >
      <SessionWatch userId={me.id} />
      {children}
    </DashboardFrame>
  );
}
