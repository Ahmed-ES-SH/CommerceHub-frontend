"use client";

import AccountSkeletonGrid from "@/app/components/userDashboard/account/AccountSkeletonGrid";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* Room for the panels while the session is read, so the page does not jump. */
export default function AccountPanelsPlaceholder() {
  const t = useTranslation("account");
  return <AccountSkeletonGrid label={t.loading} />;
}
