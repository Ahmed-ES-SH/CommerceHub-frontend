import type { DemoRole } from "@/app/lib/global/demoAccounts";
import type { Me } from "@/app/lib/global/me";

/** What the person is here for. Laravel has no account type: the role follows from the account. */
export function roleOf(me: Me): DemoRole {
  if (me.is_platform_admin) return "admin";
  return me.store ? "vendor" : "customer";
}
