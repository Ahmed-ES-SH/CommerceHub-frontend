"use client";

import AreaErrorPage from "@/app/components/global/errors/AreaErrorPage";

export default function VendorDashboardError({ error, retry }: { error: unknown; retry: () => void }) {
  return <AreaErrorPage error={error} retry={retry} />;
}
