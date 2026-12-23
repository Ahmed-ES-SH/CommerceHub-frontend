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
  heroUrl: string;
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
    ever_approved: false,
  };
}

const reviewStores: AdminStoreRecord[] = [
  reviewStore({ id: "8", slug: "loom-and-ladder", name: "Loom & Ladder", initials: "LL", owner: {
    id: "user-16", name: "Amal Saleh", email: "amal.saleh@example.com",
  }, status: "pending", heroUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15" }),
  reviewStore({ id: "9", slug: "little-lantern", name: "Little Lantern", initials: "LL", owner: {
    id: "user-17", name: "Fatima Ali", email: "fatima.ali@example.com",
  }, status: "pending", heroUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38" }),
  reviewStore({ id: "10", slug: "corner-kiln", name: "Corner Kiln", initials: "CK", owner: {
    id: "user-15", name: "Nadia Youssef", email: "nadia.youssef@example.com",
  }, status: "rejected", heroUrl: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9" }),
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
    ever_approved: true,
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
    ever_approved: true,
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
  return {
    ...store,
    owner: storeOwners[store.slug],
    ever_approved: store.status === "active" || store.status === "suspended",
  };
}

const existingStores: AdminStoreRecord[] = mockAllStores.map(existingStoreRecord);

export const adminStoreRecords: AdminStoreRecord[] = [...existingStores, ...reviewStores, ...inventedActiveStores];
