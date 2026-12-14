import { Suspense } from "react";
import { notFound } from "next/navigation";
import AlertsList from "@/app/components/adminDashboard/admin/alerts/AlertsList";
import { getAdminAlerts } from "@/app/helpers/dashboard/getAdminAlerts";
import { getAdminCounts } from "@/app/helpers/dashboard/getAdminCounts";
import { hasLocale } from "@/app/lib/global/locales";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function AlertsContent({ params, searchParams }: Props) {
  const [{ locale }, address] = await Promise.all([params, searchParams]);
  if (!hasLocale(locale)) notFound();
  const filters: AdminAddress = address;
  const state = address.state === "resolved" ? "resolved" : "open";
  const [list, resolved, counts] = await Promise.all([
    getAdminAlerts({ ...filters, state }),
    state === "open" ? getAdminAlerts({ ...filters, state: "resolved" }) : Promise.resolve(null),
    getAdminCounts(filters),
  ]);
  return <AlertsList locale={locale} state={state} alerts={list.data} resolvedRecently={resolved?.data ?? []} openCount={counts.alerts_open} resolvedCount={list.counts.resolved} mostUrgent={list.mostUrgent} typeCounts={list.typeCounts} currentPage={list.meta.current_page} lastPage={list.meta.last_page}/>;
}

export default function AlertsPage(props: Props) {
  return <Suspense fallback={<div className="p-8" aria-busy="true"/>}><AlertsContent {...props}/></Suspense>;
}
