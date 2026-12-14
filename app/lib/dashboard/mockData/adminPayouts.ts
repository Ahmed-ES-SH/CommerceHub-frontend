import type { AdminPayout } from "@/app/lib/dashboard/adminTypes";

export const adminNonCopperPayouts: AdminPayout[] = [
  {
    id: "pay-salt-1", amount_cents: 5000, reference: "TR-2012",
    note: null, created_at: "2026-12-06T09:00:00Z",
    store: { id: "2", slug: "salt-lane-tea", name: "Salt Lane Tea", status: "active" },
    recorded_by: "Sara Nabil",
  },
  {
    id: "pay-moss-1", amount_cents: 7000, reference: "TR-2014",
    note: null, created_at: "2026-12-04T09:00:00Z",
    store: { id: "6", slug: "moss-and-mortar", name: "Moss & Mortar", status: "active" },
    recorded_by: null,
  },
];
