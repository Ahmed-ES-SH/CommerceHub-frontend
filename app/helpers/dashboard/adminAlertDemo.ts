import { hiddenPerson } from "@/app/helpers/dashboard/hidePeople";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";

/**
  The admin's name is a person's. The note is hidden too, because admins write
  it to each other about one customer's payment. A payout's note and the reason
  of a store's status change stay visible: they are written for the seller, and
  the rule hides only names and contact details (build notes 10).
*/
export function demoSafeResolution(alert: AdminAlert): Pick<AdminAlert, "resolved_by" | "resolution_note"> {
  return { resolved_by: alert.resolved_by && hiddenPerson.name, resolution_note: null };
}
