import { notFound } from "next/navigation";
import CartProvider from "@/app/components/global/CartProvider";
import DashboardFrame, { type DashboardFrameProps } from "@/app/components/global/DashboardFrame";
import DashboardRoleTag from "@/app/components/global/DashboardRoleTag";
import ToastProvider from "@/app/components/global/ToastProvider";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import AdminDemoStrip from "@/app/components/adminDashboard/shared/AdminDemoStrip";
import AdminPanelActions from "@/app/components/adminDashboard/shared/AdminPanelActions";
import AdminTopBarActions from "@/app/components/adminDashboard/shared/AdminTopBarActions";
import { adminNavRows } from "@/app/helpers/dashboard/adminNavRows";
import { getAdminCounts } from "@/app/helpers/dashboard/getAdminCounts";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale, type Locale } from "@/app/lib/global/locales";

// The texts that client components in the frame and on the admin pages read.
const namespaces = [
  "adminFrame",
  "adminOverview",
  "adminStores",
  "adminOrders",
  "adminOrderDetails",
  "payouts",
  "users",
  "categories",
  "featured",
] as const;

async function loadAdminFrame(locale: Locale) {
  const t = getTranslations(locale, "adminFrame");
  const counts = await getAdminCounts();
  const nav = adminNavRows(locale, {
    ...t.nav,
    alertsOpen: (count) => formatMessage(t.alertsOpen, { count }),
  }, counts);
  return { t, counts, nav };
}

type AdminFrameModel = Awaited<ReturnType<typeof loadAdminFrame>>;

function adminFrameProps(locale: Locale, model: AdminFrameModel): Omit<DashboardFrameProps, "children"> {
  const { t, counts, nav } = model;
  return {
    locale,
    labels: { nav: t.frame.nav, menu: t.frame.menu, close: t.frame.close },
    nav,
    strip: <AdminDemoStrip />,
    menuCount: counts.alerts_open > 0 ? counts.alerts_open : undefined,
    menuCountLabel: formatMessage(t.menuAlertsOpen, { count: counts.alerts_open }),
    brand: <DashboardRoleTag demoLabel={t.demoAdmin} roleLabel={t.admin} />,
    actions: <AdminTopBarActions locale={locale} />,
    panelExtra: <AdminPanelActions locale={locale} />,
  };
}

// SWAP POINT (research R5): this client session is UI state, not sign-in protection.
export default async function AdminFrameLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const model = await loadAdminFrame(locale);

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      {/* The account menu of a signed-in person empties the cart on sign-out. */}
      <CartProvider>
        <ToastProvider>
          <DashboardFrame {...adminFrameProps(locale, model)}>
            {children}
          </DashboardFrame>
        </ToastProvider>
      </CartProvider>
    </TranslationsProvider>
  );
}
