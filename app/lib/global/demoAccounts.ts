import "server-only";
import type { DemoRole } from "@/app/lib/global/demoRoles";

/*
  Demo accounts (PRD §6.13 US-DEMO-01 AC1): exactly one shared account per
  demo role, shown with its credentials on the login page.

  The API creates the same three accounts from its own list (backend,
  database/seeders/data/demo/people.php; written by DemoAccountsSeeder locally
  and by `demo:reset` online), so the two lists change together. They are public
  on purpose. The ".test" domain is reserved and never delivers mail. The browser
  gets them only from a page that offers them (DEMO_ENABLED).
*/

export type DemoAccount = {
  role: DemoRole;
  email: string;
  password: string;
};

export const demoAccounts: readonly DemoAccount[] = [
  { role: "customer", email: "customer@commercehub.test", password: "demo-customer-1" },
  { role: "vendor", email: "vendor@commercehub.test", password: "demo-vendor-1" },
  { role: "admin", email: "admin@commercehub.test", password: "demo-admin-1" },
];
