import { mockLatency } from "@/app/helpers/global/mockLatency";
import type {
  AdminFeaturedDecision,
  AdminFeaturedProduct,
  AdminFeaturedResult,
} from "@/app/lib/dashboard/adminFeaturedTypes";

const STATUS_AFTER = {
  approve: "approved",
  feature: "approved",
  reject: "rejected",
  unfeature: "none",
} as const;

/*
  SWAP POINT: POST /admin/products/{id}/featured with { decision }. Its 409
  ILLEGAL_TRANSITION means that another admin already decided.
  Review states: "?mock=already-decided", "?mock=save-failed" and "?mock=demo".
*/
export async function decideAdminFeatured(
  product: AdminFeaturedProduct,
  decision: AdminFeaturedDecision,
  scenario: string,
): Promise<AdminFeaturedResult> {
  await mockLatency();
  if (scenario === "demo") return { ok: false, code: "DEMO_READ_ONLY" };
  if (scenario === "already-decided") return { ok: false, code: "ILLEGAL_TRANSITION" };
  if (scenario === "save-failed") return { ok: false, code: "FAILED" };
  const status = STATUS_AFTER[decision];
  return {
    ok: true,
    data: {
      ...product,
      featured_status: status,
      featured_at: status === "approved" ? new Date().toISOString() : null,
    },
  };
}
