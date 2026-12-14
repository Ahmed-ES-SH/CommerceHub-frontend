"use client";

import AreaErrorPage from "@/app/components/global/errors/AreaErrorPage";

export default function UserDashboardError({ error, retry }: { error: unknown; retry: () => void }) {
  return <AreaErrorPage error={error} retry={retry} />;
}
