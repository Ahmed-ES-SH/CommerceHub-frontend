import type { AdminOrderStoreTile } from "@/app/lib/dashboard/adminTypes";
import type { VendorFeaturedStatus, VendorProductStatus } from "@/app/lib/dashboard/vendorTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { ImageResource, StoreStatus } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

export type AdminFeaturedProduct = {
  id: string;
  name: string;
  description: string;
  price_from_cents: number;
  stock: number;
  category_name: string | null;
  /** True when the product has several prices; the page then says "from". */
  has_price_range: boolean;
  image: ImageResource | null;
  icon: ProductIconName;
  status: VendorProductStatus;
  store: AdminOrderStoreTile & { status: StoreStatus };
  featured_status: VendorFeaturedStatus;
  featured_nominated_at: string | null;
  featured_at: string | null;
};

export type AdminFeaturedLists = {
  /** Oldest first. */
  nominated: AdminFeaturedProduct[];
  /** Newest first. */
  featured: AdminFeaturedProduct[];
};

export type AdminFeaturedData = {
  lists: AdminFeaturedLists;
  /** Null before a search. */
  results: AdminFeaturedProduct[] | null;
};

/** The API's own words for the four actions. */
export type AdminFeaturedDecision = "approve" | "reject" | "feature" | "unfeature";

/** Where on the page a button stands; one product can have buttons in two places. */
export type AdminFeaturedPlace = "next" | "waiting" | "now" | "search";

export type AdminFeaturedPress = {
  product: AdminFeaturedProduct;
  decision: AdminFeaturedDecision;
  place: AdminFeaturedPlace;
};

export type AdminFeaturedResult = ActionResult<
  AdminFeaturedProduct,
  "DEMO_READ_ONLY" | "ILLEGAL_TRANSITION" | "FAILED"
>;
