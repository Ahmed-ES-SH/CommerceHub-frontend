# CommerceHub: site paths

Main URL: <https://commerce-hub-frontend-smoky.vercel.app>

Checked against the code and the live site on 2026-12-15.

- Every page exists in English (`/en`) and Arabic (`/ar`). `{locale}` in a path is one of these two.
- A path without a language redirects to the visitor's language: `/login` opens `/en/login` or `/ar/login`.
- Other parts in braces, such as `{storeSlug}`, change with the item. Their links open a sample item, which the live data may not have.
- Pages that aren't connected to the API yet run on sample data ([README.md](README.md), "Status"). The shopper pages, checkout and both dashboards ask you to sign in first; the sign-in page lists a demo account for each role.

| Area | Starts at | Pages |
|---|---|---|
| Website (public pages) | `/{locale}` | 9 |
| Sign in and account access | `/{locale}/login` | 5 |
| User dashboard (shopper) | `/{locale}/orders` | 3 |
| Vendor dashboard | `/{locale}/vendor` | 15 |
| Admin dashboard | `/{locale}/admin` | 10 |
| **Total** | | **42** |

## Website (public pages)

| Title | Path | What it is for | Open |
|---|---|---|---|
| **Home** | `/{locale}` | The landing page: featured products, stores and search | [EN](https://commerce-hub-frontend-smoky.vercel.app/en) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar) |
| **All stores** | `/{locale}/stores` | The directory of every open store | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/stores) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/stores) |
| **Search** | `/{locale}/search` | Product search. The search words go in `?q=` | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/search?q=mug) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/search?q=mug) |
| **Storefront** | `/{locale}/s/{storeSlug}` | One store's public page, with its products and sections | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/s/copper-kettle) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/s/copper-kettle) |
| **Product details** | `/{locale}/s/{storeSlug}/products/{productSlug}` | One product: photos, options, price and Add to cart | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/s/copper-kettle/products/ramen-bowl) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/s/copper-kettle/products/ramen-bowl) |
| **Cart** | `/{locale}/cart` | The shopper's cart, with one bag for each store | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/cart) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/cart) |
| **Checkout** | `/{locale}/checkout/{storeSlug}` | Address and payment for one store's bag | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/checkout/copper-kettle) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/checkout/copper-kettle) |
| **Payment result** | `/{locale}/checkout/{storeSlug}/return` | Where Stripe sends the shopper after payment. Needs `?order=` | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/checkout/copper-kettle/return?order=CH-000123) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/checkout/copper-kettle/return?order=CH-000123) |
| **Unsubscribe** | `/{locale}/unsubscribe` | Stops a store's newsletter. Opened from an email, with `store`, `email` and `signature` | No sample link, because Laravel signs each one. See below |

**A real unsubscribe link:** sign in as a seller whose store has subscribers, open Subscribers, press "Export CSV" and copy an `unsubscribe_url` from the file. It names no language. Locally the demo seller's store has sample subscribers after `db:seed --class=DemoAccountsSeeder`.

## Sign in and account access

| Title | Path | What it is for | Open |
|---|---|---|---|
| **Sign in** | `/{locale}/login` | Sign in, or pick a demo account. `#demo-accounts` opens the demo list | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/login) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/login) |
| **Create account** | `/{locale}/register` | Sign up as a shopper. `?type=vendor` opens the seller form | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/register) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/register) |
| **Forgot password** | `/{locale}/forgot-password` | Asks for an email address and sends a reset link to it | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/forgot-password) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/forgot-password) |
| **Set a new password** | `/{locale}/reset-password` | Opened from the reset email, with `email` and `token`. The sample link opens the form, but the API refuses its token | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/reset-password?email=mona.hassan@example.com&token=sample) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/reset-password?email=mona.hassan@example.com&token=sample) |
| **Verify email** | `/{locale}/verify-email` | Confirms the account's email address with a 6-digit code. Asks you to sign in first | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/verify-email) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/verify-email) |

## User dashboard (shopper)

| Title | Path | What it is for | Open |
|---|---|---|---|
| **My orders** | `/{locale}/orders` | The shopper's orders from every store | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/orders) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/orders) |
| **Order details** | `/{locale}/orders/{orderNumber}` | One order: items, payment and delivery status | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/orders/CH-000123) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/orders/CH-000123) |
| **Account settings** | `/{locale}/account` | Change details, password and language | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/account) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/account) |

## Vendor dashboard

| Title | Path | What it is for | Open |
|---|---|---|---|
| **Overview** | `/{locale}/vendor` | The seller's orders and balance at a glance | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor) |
| **Open your store** | `/{locale}/vendor/create-store` | Set up a store and send it for review | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/create-store) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/create-store) |
| **Products** | `/{locale}/vendor/products` | Every product in the store, with its stock | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/products) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/products) |
| **Add product** | `/{locale}/vendor/products/new` | The form for a new product | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/products/new) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/products/new) |
| **Edit product** | `/{locale}/vendor/products/{id}` | Change one product | Open a product from Products |
| **Orders** | `/{locale}/vendor/orders` | Everything shoppers bought from the store | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/orders) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/orders) |
| **Order details** | `/{locale}/vendor/orders/{orderNumber}` | One order, with its delivery updates | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/orders/CH-000123) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/orders/CH-000123) |
| **Balance** | `/{locale}/vendor/balance` | Sales, refunds and payouts | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/balance) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/balance) |
| **Coupons** | `/{locale}/vendor/coupons` | Every discount code | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/coupons) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/coupons) |
| **Add coupon** | `/{locale}/vendor/coupons/new` | The form for a new coupon | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/coupons/new) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/coupons/new) |
| **Edit coupon** | `/{locale}/vendor/coupons/{couponId}` | Change one coupon | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/coupons/cpn-6) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/coupons/cpn-6) |
| **Subscribers** | `/{locale}/vendor/subscribers` | People who signed up for the store's newsletter | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/subscribers) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/subscribers) |
| **Landing page builder** | `/{locale}/vendor/landing-page` | Build the sections of the storefront | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/landing-page) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/landing-page) |
| **Store theme** | `/{locale}/vendor/theme` | Choose the store's color and typeface | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/theme) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/theme) |
| **Store settings** | `/{locale}/vendor/settings` | Change the store's name, logo and description | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/vendor/settings) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/vendor/settings) |

## Admin dashboard

| Title | Path | What it is for | Open |
|---|---|---|---|
| **Overview** | `/{locale}/admin` | Sales, commission and open work for the whole platform | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/admin) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/admin) |
| **Alerts** | `/{locale}/admin/alerts` | Payments that need a person to look at them | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/admin/alerts) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/admin/alerts) |
| **Stores** | `/{locale}/admin/stores` | All stores, and the new ones waiting for review | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/admin/stores) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/admin/stores) |
| **Store details** | `/{locale}/admin/stores/{storeId}` | One store: status, history and balance. Approve or reject a waiting store, suspend an open one, reactivate a suspended one | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/admin/stores/3) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/admin/stores/3) |
| **Orders** | `/{locale}/admin/orders` | Every order from every store | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/admin/orders) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/admin/orders) |
| **Order details** | `/{locale}/admin/orders/{orderNumber}` | One order, its alert and where its money is | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/admin/orders/CH-000123) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/admin/orders/CH-000123) |
| **Payouts** | `/{locale}/admin/payouts` | Store balances and recorded payouts | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/admin/payouts) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/admin/payouts) |
| **Users** | `/{locale}/admin/users` | Everyone with an account | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/admin/users) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/admin/users) |
| **Categories** | `/{locale}/admin/categories` | The kinds of products stores can sell | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/admin/categories) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/admin/categories) |
| **Featured products** | `/{locale}/admin/featured` | Choose the products the home page shows | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/admin/featured) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/admin/featured) |

## Sample stores

Each store has its own storefront at `/{locale}/s/{storeSlug}`.

| Store | Open |
|---|---|
| Northwind Knits | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/s/northwind-knits) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/s/northwind-knits) |
| Salt Lane Tea | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/s/salt-lane-tea) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/s/salt-lane-tea) |
| Copper Kettle | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/s/copper-kettle) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/s/copper-kettle) |
| Paper & Pine | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/s/paper-and-pine) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/s/paper-and-pine) |
| Byte Bazaar | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/s/byte-bazaar) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/s/byte-bazaar) |
| Moss & Mortar | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/s/moss-and-mortar) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/s/moss-and-mortar) |
| Rusty Spoke (suspended, shows Store unavailable) | [EN](https://commerce-hub-frontend-smoky.vercel.app/en/s/rusty-spoke) · [AR](https://commerce-hub-frontend-smoky.vercel.app/ar/s/rusty-spoke) |

## Page not found

Any other address shows the Page not found screen. So does an item that doesn't exist, such as an unknown order number.
