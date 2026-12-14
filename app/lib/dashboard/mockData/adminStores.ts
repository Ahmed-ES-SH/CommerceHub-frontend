import { mockAllStores } from "@/app/lib/global/mockData";
import type { AdminStoreRecord } from "@/app/lib/dashboard/adminTypes";

const storeTemplate = mockAllStores[0];

type ReviewStoreSeed = {
  id: string;
  slug: string;
  name: string;
  initials: string;
  owner: AdminStoreRecord["owner"];
  status: "pending" | "rejected";
  submittedAt: string;
  heroUrl: string;
  rejectionReason?: string;
  rejectedAt?: string;
};

function reviewHeroImage(seed: ReviewStoreSeed): AdminStoreRecord["hero_image"] {
  return {
    id: `${seed.id}-hero`,
    url: seed.heroUrl,
    alt_text: `${seed.name} storefront`,
    width: 1200,
    height: 800,
    sort_order: 0,
  };
}

function reviewStore(seed: ReviewStoreSeed): AdminStoreRecord {
  return {
    ...storeTemplate,
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    initials: seed.initials,
    status: seed.status,
    description: `${seed.name} goods made in small runs.`,
    hero_image: reviewHeroImage(seed),
    logo: null,
    owner: seed.owner,
    product_count: seed.status === "pending" ? 3 : 0,
    last_submitted_at: seed.submittedAt,
    ever_approved: false,
    rejection_reason: seed.rejectionReason ?? null,
    status_history: reviewHistory(seed),
  };
}

function reviewHistory(seed: ReviewStoreSeed): AdminStoreRecord["status_history"] {
  const submitted = {
    id: `${seed.id}-submitted`,
    action: seed.status === "pending" && seed.rejectionReason ? "resubmitted" as const : "submitted" as const,
    actor: seed.owner.name,
    at: seed.submittedAt,
    reason: null,
  };
  if (!seed.rejectionReason) return [submitted];
  const rejected = {
    id: `${seed.id}-rejected`, action: "rejected" as const, actor: "Sara Nabil",
    at: seed.rejectedAt ?? "2026-12-10T12:00:00Z", reason: seed.rejectionReason,
  };
  return seed.status === "rejected" ? [rejected, submitted] : [submitted, rejected];
}

const reviewStores: AdminStoreRecord[] = [
  reviewStore({ id: "8", slug: "loom-and-ladder", name: "Loom & Ladder", initials: "LL", owner: {
    id: "user-16", name: "Amal Saleh", email: "amal.saleh@example.com",
  }, status: "pending", submittedAt: "2026-12-10T09:05:00Z", heroUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15" }),
  reviewStore({ id: "9", slug: "little-lantern", name: "Little Lantern", initials: "LL", owner: {
    id: "user-17", name: "Fatima Ali", email: "fatima.ali@example.com",
  }, status: "pending", submittedAt: "2026-12-11T16:30:00Z", heroUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38", rejectionReason: "Add photos of the finished products." }),
  reviewStore({ id: "10", slug: "corner-kiln", name: "Corner Kiln", initials: "CK", owner: {
    id: "user-15", name: "Nadia Youssef", email: "nadia.youssef@example.com",
  }, status: "rejected", submittedAt: "2026-12-06T10:00:00Z", heroUrl: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9", rejectedAt: "2026-12-07T10:00:00Z", rejectionReason: "Add clearer details about your handmade ceramics." }),
];

const inventedActiveStores: AdminStoreRecord[] = [
  {
    ...storeTemplate,
    id: "11", slug: "petal-and-pumice", name: "Petal and Pumice", initials: "PP", status: "active",
    description: "Botanical bath and body goods made in gentle seasonal batches.",
    product_count: 7,
    logo: null,
    hero_image: {
      id: "petal-and-pumice-hero", url: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108",
      alt_text: "Botanical bath and body goods", width: 1200, height: 800, sort_order: 0,
    },
    owner: { id: "user-23", name: "Elena Petrova", email: "elena.petrova@example.com" },
    ever_approved: true, last_submitted_at: "2026-10-28T10:00:00Z", rejection_reason: null,
    status_history: [{ id: "11-approved", action: "approved", actor: "Sara Nabil", at: "2026-10-29T10:00:00Z", reason: null }],
  },
  {
    ...storeTemplate,
    id: "12", slug: "bolt-and-button", name: "Bolt & Button", initials: "BB", status: "active",
    description: "Repair tools and small hardware for thoughtful home projects.",
    product_count: 4,
    logo: null,
    hero_image: {
      id: "bolt-and-button-hero", url: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc",
      alt_text: "Tools arranged for a home repair", width: 1200, height: 800, sort_order: 0,
    },
    owner: { id: "user-24", name: "Oscar Lind", email: "oscar.lind@example.com" },
    ever_approved: true, last_submitted_at: "2026-10-30T10:00:00Z", rejection_reason: null,
    status_history: [{ id: "12-approved", action: "approved", actor: "Sara Nabil", at: "2026-10-31T10:00:00Z", reason: null }],
  },
];

const storeOwners: Record<string, AdminStoreRecord["owner"]> = {
  "northwind-knits": { id: "user-1", name: "Ingrid Olsen", email: "ingrid.olsen@example.com" },
  "salt-lane-tea": { id: "user-2", name: "Yusuf Rahman", email: "yusuf.rahman@example.com" },
  "copper-kettle": { id: "user-3", name: "Karim Mansour", email: "karim.mansour@example.com" },
  "paper-and-pine": { id: "user-4", name: "Clara Weiss", email: "clara.weiss@example.com" },
  "byte-bazaar": { id: "user-5", name: "Dev Patel", email: "dev.patel@example.com" },
  "moss-and-mortar": { id: "user-6", name: "Leila Haddad", email: "leila.haddad@example.com" },
  "rusty-spoke": { id: "user-7", name: "Mateo Reyes", email: "mateo.reyes@example.com" },
};

function existingStoreRecord(store: (typeof mockAllStores)[number]): AdminStoreRecord {
  const approved = store.status === "active" || store.status === "suspended";
  return {
    ...store,
    owner: storeOwners[store.slug],
    ever_approved: approved,
    last_submitted_at: "2026-11-09T09:00:00Z",
    rejection_reason: store.status === "suspended" ? "Several paid orders were not shipped." : null,
    status_history: [{
      id: `${store.id}-status`,
      action: store.status === "suspended" ? "suspended" : "approved",
      actor: "Sara Nabil",
      at: store.status === "suspended" ? "2026-12-09T10:00:00Z" : "2026-11-09T09:00:00Z",
      reason: store.status === "suspended" ? "Several paid orders were not shipped." : null,
    }],
  };
}

const existingStores: AdminStoreRecord[] = mockAllStores.map(existingStoreRecord);

export const adminStoreRecords: AdminStoreRecord[] = [...existingStores, ...reviewStores, ...inventedActiveStores];
