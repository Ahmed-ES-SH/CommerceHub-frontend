import { safeReturnPath } from "@/app/helpers/global/signInDestination";
import { locales } from "@/app/lib/global/locales";

/** Why the visitor was sent to the sign-in page, and the order number when there is one. */
export type SignInReason =
  | { key: "orders" }
  | { key: "order"; number: string }
  | { key: "account" }
  | { key: "checkout" }
  | { key: "createStore" }
  | { key: "verifyEmail" };

const LOCALE = `(?:${locales.join("|")})`;
const ORDERS = new RegExp(`^/${LOCALE}/orders$`);
const ORDER = new RegExp(`^/${LOCALE}/orders/([^/]+)$`);
const ACCOUNT = new RegExp(`^/${LOCALE}/account$`);
const CHECKOUT = new RegExp(`^/${LOCALE}/checkout/`);
const CREATE_STORE = new RegExp(`^/${LOCALE}/vendor/create-store$`);
const VERIFY_EMAIL = new RegExp(`^/${LOCALE}/verify-email$`);

/** An order number that may be put in the page as text. */
const ORDER_NUMBER = /^CH-\d+$/;

/*
  The reason line above the form, read from the safe return path only. Every
  other path, and an order number that does not look like one, gives null so
  text from the address never lands on the page.
*/
export function signInReason(value: string | null): SignInReason | null {
  const path = safeReturnPath(value);
  if (!path) return null;
  const clean = path.split(/[?#]/)[0];

  if (ORDERS.test(clean)) return { key: "orders" };
  if (ACCOUNT.test(clean)) return { key: "account" };
  if (CHECKOUT.test(clean)) return { key: "checkout" };
  if (CREATE_STORE.test(clean)) return { key: "createStore" };
  if (VERIFY_EMAIL.test(clean)) return { key: "verifyEmail" };

  const order = clean.match(ORDER);
  if (order && ORDER_NUMBER.test(order[1])) return { key: "order", number: order[1] };
  return null;
}
