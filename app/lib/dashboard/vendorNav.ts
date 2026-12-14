/*
  The pages of the seller dashboard, in the order of the navigation (build
  notes 04). A page that has not landed stays out of the navigation; turn its
  switch on when its page lands. The landing page, the coupons and the
  subscribers come later, so they are off for now.
*/
export const vendorNavPages = {
  overview: true,
  products: true,
  orders: true,
  balance: true,
  landingPage: false,
  coupons: false,
  subscribers: false,
  settings: true,
} as const;

export type VendorNavId = keyof typeof vendorNavPages;
