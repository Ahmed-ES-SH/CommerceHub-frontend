import type { AdminUser } from "@/app/lib/dashboard/adminTypes";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { orderCustomers } from "@/app/lib/global/mockData/orders/customers";

type UserSeed = {
  id: string;
  name: string;
  email: string;
  joined: string;
  storeSlug: string | null;
  isDemo: boolean;
  isAdmin?: boolean;
  demoRole?: AdminUser["demo_role"];
};

const userSeeds: UserSeed[] = [
  {
    id: "user-1", name: "Ingrid Olsen", email: "ingrid.olsen@example.com",
    joined: "2026-10-01", storeSlug: "northwind-knits", isDemo: true,
  },
  {
    id: "user-2", name: "Yusuf Rahman", email: "yusuf.rahman@example.com",
    joined: "2026-10-03", storeSlug: "salt-lane-tea", isDemo: true,
  },
  {
    id: "user-3", name: "Karim Mansour", email: "karim.mansour@example.com",
    joined: "2026-10-05", storeSlug: "copper-kettle", isDemo: true, demoRole: "vendor",
  },
  {
    id: "user-4", name: "Clara Weiss", email: "clara.weiss@example.com",
    joined: "2026-10-07", storeSlug: "paper-and-pine", isDemo: true,
  },
  {
    id: "user-5", name: "Dev Patel", email: "dev.patel@example.com",
    joined: "2026-10-09", storeSlug: "byte-bazaar", isDemo: true,
  },
  {
    id: "user-6", name: "Leila Haddad", email: "leila.haddad@example.com",
    joined: "2026-10-11", storeSlug: "moss-and-mortar", isDemo: true,
  },
  {
    id: "user-7", name: "Mateo Reyes", email: "mateo.reyes@example.com",
    joined: "2026-10-13", storeSlug: "rusty-spoke", isDemo: true,
  },
  {
    id: "user-8", name: "Mona Hassan", email: "mona.hassan@example.com",
    joined: "2026-11-01", storeSlug: null, isDemo: true, demoRole: "customer",
  },
  {
    id: "user-9", name: "Omar Khaled", email: "omar.khaled@example.com",
    joined: "2026-11-03", storeSlug: null, isDemo: true,
  },
  {
    id: "user-10", name: "Rami Aziz", email: "rami.aziz@example.com",
    joined: "2026-11-05", storeSlug: null, isDemo: true,
  },
  {
    id: "user-11", name: "Lina Farouk", email: "lina.farouk@example.com",
    joined: "2026-11-07", storeSlug: null, isDemo: true,
  },
  {
    id: "user-12", name: "Adam Reed", email: "adam.reed@example.com",
    joined: "2026-11-09", storeSlug: null, isDemo: true,
  },
  {
    id: "user-13", name: "Julia Stone", email: "julia.stone@example.com",
    joined: "2026-11-11", storeSlug: null, isDemo: true,
  },
  {
    id: "user-14", name: "Sara Nabil", email: "sara.nabil@example.com",
    joined: "2026-11-13", storeSlug: null, isDemo: true, isAdmin: true, demoRole: "admin",
  },
  {
    id: "user-15", name: "Nadia Youssef", email: "nadia.youssef@example.com",
    joined: "2026-11-15", storeSlug: "corner-kiln", isDemo: true,
  },
  {
    id: "user-16", name: "Amal Saleh", email: "amal.saleh@example.com",
    joined: "2026-11-17", storeSlug: "loom-and-ladder", isDemo: true,
  },
  {
    id: "user-17", name: "Fatima Ali", email: "fatima.ali@example.com",
    joined: "2026-11-18", storeSlug: "little-lantern", isDemo: true,
  },
  {
    id: "user-18", name: "Evan Brooks", email: "evan.brooks@example.com",
    joined: "2026-12-01", storeSlug: null, isDemo: false,
  },
  {
    id: "user-19", name: "Priya Shah", email: "priya.shah@example.com",
    joined: "2026-12-02", storeSlug: null, isDemo: false,
  },
  {
    id: "user-20", name: "Noah Williams", email: "noah.williams@example.com",
    joined: "2026-12-03", storeSlug: null, isDemo: false,
  },
  {
    id: "user-21", name: "Maya Chen", email: "maya.chen@example.com",
    joined: "2026-12-04", storeSlug: null, isDemo: false,
  },
  {
    id: "user-22", name: "Aisha Khan", email: "aisha.khan@example.com",
    joined: "2026-12-06", storeSlug: null, isDemo: false, isAdmin: true,
  },
  {
    id: "user-23", name: "Elena Petrova", email: "elena.petrova@example.com",
    joined: "2026-10-28", storeSlug: "petal-and-pumice", isDemo: true,
  },
  {
    id: "user-24", name: "Oscar Lind", email: "oscar.lind@example.com",
    joined: "2026-10-30", storeSlug: "bolt-and-button", isDemo: true,
  },
];

const storeBySlug = new Map(adminStoreRecords.map((store) => [store.slug, store]));
const seededUsers = userSeeds.map((seed) => {
  const store = seed.storeSlug ? storeBySlug.get(seed.storeSlug) : undefined;
  return {
    id: seed.id,
    name: seed.name,
    email: seed.email,
    joined_at: `${seed.joined}T09:00:00Z`,
    is_demo: seed.isDemo,
    demo_role: seed.demoRole ?? null,
    is_platform_admin: seed.isAdmin ?? false,
    store: store ? { id: store.id, slug: store.slug, name: store.name } : null,
  };
});

const seededEmails = new Set(seededUsers.map((user) => user.email));
const missingOrderUsers: AdminUser[] = Object.values(orderCustomers)
  .filter((profile) => !seededEmails.has(profile.customer.email))
  .map((profile, index) => ({
    id: `user-sample-${profile.customer.id}`,
    name: profile.customer.name,
    email: profile.customer.email,
    joined_at: `2026-11-${String(index + 18).padStart(2, "0")}T09:00:00Z`,
    is_demo: true,
    demo_role: null,
    is_platform_admin: false,
    store: null,
  }));

const additionalUsers: AdminUser[] = Array.from({ length: 53 }, (_, index) => {
  const sequence = index + 34;
  const joined = new Date(Date.UTC(2026, 11, (index % 12) + 1, 9)).toISOString();
  return {
    id: `user-${sequence}`,
    name: `Shopper ${sequence}`,
    email: `shopper.${sequence}@example.com`,
    joined_at: joined,
    is_demo: false,
    demo_role: null,
    is_platform_admin: false,
    store: null,
  };
});

export const adminUsers: AdminUser[] = [...seededUsers, ...missingOrderUsers, ...additionalUsers];
