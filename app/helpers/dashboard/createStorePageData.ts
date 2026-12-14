import { mockStores } from "@/app/lib/global/mockData/stores";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";
import { SAMPLE_STORE_RETRY_AT } from "@/app/lib/dashboard/vendorConstants";

/*
  The sample data the Create store page starts from (build notes 08): the
  store that was rejected, and the painted fronts on the page's awning.

  SWAP POINT: the rejected store comes from the seller's own store once the
  BFF answers (GET /api/vendor/store). The page reads it on the server and
  hands it down.
*/

export type RejectedStoreSample = {
  name: string;
  slug: string;
  description: string;
  color: string;
  face: StoreFaceId;
  /** The admin's reason, in the two languages. */
  reason: { en: string; ar: string };
};

export type PaintedFront = {
  name: string;
  color: string;
  onColor: string;
  tintColor: string;
  face: StoreFaceId;
};

const REJECTED_STORE: RejectedStoreSample = {
  name: "Petal and Pumice",
  slug: "petal-and-pumice",
  description: "Small-batch soaps with rosewater, clay and oats, cut and cured by hand.",
  color: "#f4b6c2",
  face: "young-serif",
  reason: {
    en: "Your description says soaps, but the logo and the name say a bakery. Tell us what you actually sell.",
    ar: "وصفك يذكر الصابون، لكن الشعار والاسم يقولان إنه مخبزة. أخبرنا بما تبيعه فعلًا.",
  },
};

const FRONT_SLUGS = ["northwind-knits", "copper-kettle", "salt-lane-tea", "paper-and-pine"];

export type CreateStorePageData = {
  rejected: RejectedStoreSample;
  fronts: PaintedFront[];
  retryAt: string;
};

export function createStorePageData(): CreateStorePageData {
  return { rejected: REJECTED_STORE, fronts: paintedFronts(), retryAt: SAMPLE_STORE_RETRY_AT };
}

function paintedFronts(): PaintedFront[] {
  return FRONT_SLUGS.flatMap((slug) => {
    const store = mockStores.find((candidate) => candidate.slug === slug);
    if (!store) return [];
    return [
      {
        name: store.name,
        color: store.theme.primary_color,
        onColor: store.theme.on_color,
        tintColor: store.theme.tint_color,
        face: store.theme.face,
      },
    ];
  });
}
