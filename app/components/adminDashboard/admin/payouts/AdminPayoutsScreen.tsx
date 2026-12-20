import EmptyPanel from "@/app/components/global/EmptyPanel";
import AdminPayoutsBoard from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBoard";
import AdminPayoutsFailure from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsFailure";
import AdminPayoutsHeading from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsHeading";
import { getAdminPayouts, type AdminPayoutsAnswer } from "@/app/helpers/dashboard/getAdminPayouts";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminPayoutsSearchParams = Promise<AdminAddress>;

/* Before the first sale, and after a failed load, only the title, the strip and one message are left. */
export default async function AdminPayoutsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AdminPayoutsSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = await searchParams;
  let answer: AdminPayoutsAnswer;
  try {
    answer = await getAdminPayouts(address);
  } catch (error) {
    console.error(error);
    return (
      <>
        <AdminPayoutsHeading locale={locale} />
        <AdminPayoutsFailure />
      </>
    );
  }

  const t = getTranslations(locale, "payouts").none;
  return (
    <>
      <AdminPayoutsHeading locale={locale} />
      {answer.balances.length === 0 ? (
        <EmptyPanel title={t.title} body={t.text} />
      ) : (
        <AdminPayoutsBoard locale={locale} answer={answer} scenario={getMockScenario(address)} />
      )}
    </>
  );
}
