import * as z from "zod/mini";

const PAYMENT_HOST = "checkout.stripe.com";

function isPaymentPage(value: string): boolean {
  // A browser reads "https:checkout.stripe.com" as a path of the page it is on, not as that host.
  if (!value.startsWith("https://") || !URL.canParse(value)) return false;
  const { host, username, password } = new URL(value);
  return host === PAYMENT_HOST && username === "" && password === "";
}

/** A payment page the shopper may be sent to: https, on Stripe's own host and port. */
export const checkoutUrlSchema = z.string().check(z.refine<string>(isPaymentPage));
