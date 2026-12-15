/*
  The pages of the seller dashboard, in the order of the navigation (build
  notes 04). A page whose switch is off stays out of the navigation and of the
  links that lead to it.
*/
export const vendorNavPages = {
  overview: true,
  products: true,
  orders: true,
  balance: true,
  landingPage: true,
  coupons: true,
  subscribers: true,
  settings: true,
} as const;

export type VendorNavId = keyof typeof vendorNavPages;
