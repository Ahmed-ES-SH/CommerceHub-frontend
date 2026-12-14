import { demoAccounts } from "@/app/lib/global/demoAccounts";
import { adminUsers } from "@/app/lib/dashboard/mockData/adminUsers";

export const hiddenPerson = { name: "O••• K•••", email: "o•••@•••" };

export function isSampleAccount(email: string | undefined): boolean {
  if (!email || demoAccounts.some((account) => account.email === email)) return false;
  return adminUsers.some((user) => user.email === email && user.is_demo && user.demo_role === null);
}

export function shouldHideAccount(email: string | undefined): boolean {
  return !isSampleAccount(email);
}

