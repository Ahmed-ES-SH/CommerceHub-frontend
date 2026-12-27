import "server-only";
import { toAdminPayoutsAnswer } from "@/app/helpers/dashboard/adminPayoutMappers";
import type { AdminPayoutsAddress } from "@/app/helpers/dashboard/adminPayoutsView";
import { readPrivateApi, readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import {
  apiAdminPayoutListSchema,
  apiAdminStoreBalancesSchema,
} from "@/app/lib/dashboard/adminPayoutAnswerSchemas";
import type { AdminPayoutsLoad } from "@/app/lib/dashboard/adminPayoutTypes";

/*
  The admin's Payouts (contracts/admin.md, Vendor payouts). Both reads need an
  admin, so the page calls requirePlatformAdmin() before this.
*/

/** `address` is what adminPayoutsAddress() read. A page past the end shows the last one. */
export async function loadAdminPayouts({ store, page }: AdminPayoutsAddress): Promise<AdminPayoutsLoad> {
  const query = new URLSearchParams({ page: String(page), per_page: String(ADMIN_PAGE_SIZES.payouts) });
  if (store) query.set("store", store);
  const [balances, payouts] = await Promise.all([
    readPrivateApi("/api/admin/store-balances", apiAdminStoreBalancesSchema),
    readPrivatePage("/api/admin/payouts", query, apiAdminPayoutListSchema),
  ]);
  if (balances.kind !== "ok" || !payouts) return { ok: false };
  return { ok: true, answer: toAdminPayoutsAnswer(balances.data, payouts) };
}
