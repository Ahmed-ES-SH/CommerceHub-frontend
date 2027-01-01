/*
  The roles of the shared demo accounts. The browser needs them to read who is
  signed in; the accounts and their passwords stay on the server
  (demoAccounts.ts).
*/
export const demoRoles = ["customer", "vendor", "admin"] as const;

export type DemoRole = (typeof demoRoles)[number];
