/*
  Demo accounts (PRD §6.13 US-DEMO-01 AC1): exactly one shared account per
  demo role, shown with its credentials on the login page.

  These are fake test values for the mocked sign-in (app/helpers/global/
  mockSignIn.ts). The ".test" domain is reserved and never delivers mail.
  When the BFF login lands, the real seed accounts replace these values.
*/

export const demoRoles = ["customer", "vendor", "admin"] as const;

export type DemoRole = (typeof demoRoles)[number];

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
