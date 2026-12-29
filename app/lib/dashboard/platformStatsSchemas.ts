import * as z from "zod/mini";
import { adminOrderStoreSchema } from "@/app/lib/dashboard/adminOrderSchemas";
import { storeStatuses } from "@/app/lib/global/orderTypes";

/*
  The platform's numbers as Laravel sends them (contracts/admin.md, Platform
  stats). platformStatsMappers.ts turns them into adminOverviewTypes.ts.
*/

const topStoreSchema = z.object({
  store: adminOrderStoreSchema,
  status: z.enum(storeStatuses),
  sales_volume_cents: z.int(),
  commission_cents: z.int(),
});

const platformStatsSchema = z.object({
  sales_volume_cents: z.int(),
  commission_cents: z.int(),
  paid_out_cents: z.int(),
  payout_count: z.int(),
  store_balance_cents: z.int(),
  orders_total: z.int(),
  active_stores: z.int(),
  top_stores: z.array(topStoreSchema),
});

export const apiPlatformStatsAnswerSchema = z.object({ data: platformStatsSchema });

export type ApiPlatformStats = z.infer<typeof platformStatsSchema>;
