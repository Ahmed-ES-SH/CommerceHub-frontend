# Screens: finished and waitlist

Checked against the code on 2026-12-15. Update this file in the same commit that lands a page.

- **Design** is a folder in `screens/html_screens/`. **Notes** is the number of the file in `screens/docs/build-notes/`.
- **Finished** means the interface is built in English and Arabic. It was first built on sample data; every screen is now connected to the API ([README.md](../README.md), "Status").
- **Built, waiting for review** means the same, but the checks and the owner's look in both languages are still open. After them, move the row to Finished. The check on 2026-12-14 looked for the files, not for every state.
- **Level** is the suggested delegation level for the interface only (see `AGENTS.md`). Connecting auth, cart, checkout or payments is separate L1 work.
- Routes are below `/[locale]`. Components are in `app/components/`.
- The `?mock=` review states and `app/lib/global/mockData/` are gone (plan 16, on `feat/final-check`, 2027-01-01, not merged).
- What the shared demo logins can't do on these pages (plan 15, part B) is in `INTEGRATION.md`, "Demo mode", in the folder above this repository.

| | Finished | Built, waiting for review | Not built |
|---|---|---|---|
| Website | 5 | 8 | 0 |
| Auth | 3 | 2 | 0 |
| Shopper | 3 | 0 | 0 |
| Vendor dashboard | 0 | 14 | 0 |
| Admin dashboard | 2 | 8 | 0 |
| Emails | 0 | 4 | 0 |
| **Total** | **13** | **36** | **0** |

## Finished

| Page | Route | Design | Components | Still to fix |
|---|---|---|---|---|
| Home | `/` | `design-drafts/home-draft-6-high-street.html` | `website/home/` | |
| Search results | `/search` | None | `website/search/` | |
| Store directory | `/stores` | None | `website/stores/` | |
| Storefront | `/s/[storeSlug]` | `copper_kettle_storefront` shows the new sections only | `website/s/storeSlug/`, `global/storeSections/` | New sections are waiting for review, see W2 |
| Sign in | `/login` | `sign_in` | `auth/login/` | |
| Forgot password | `/forgot-password` | `forgot_password` | `auth/forgot-password/` | |
| Verify email | `/verify-email` | `verify_email` | `auth/verify-email/` | |
| Newsletter unsubscribe | `/unsubscribe` | `newsletter_unsubscribe_copper_kettle` | `website/unsubscribe/` | Connected to the API (plan 13) |
| My orders | `/orders` | `my_orders_mona_hassan` | `userDashboard/orders/` | |
| Order details | `/orders/[orderNumber]` | `order_details_copper_kettle` | `userDashboard/orders/orderNumber/` | |
| Account settings | `/account` | `account_settings_mona_hassan` | `userDashboard/account/` | The language is saved to the account and the saved addresses panel is gone (plan 15, part A). The shopfronts are real stores (plan 16) |
| Featured products | `/admin/featured` | `admin_dashboard_featured_products` | `adminDashboard/admin/featured/` | Connected to the API (plan 12) |
| Admin overview | `/admin` | `admin_dashboard_overview` | `adminDashboard/admin/` | Connected to the API (plan 14) |

### Fixes in finished pages

From `screens/docs/DECISIONS.md`. All four are in the code and wait for the owner's look.

1. **Verify email:** the texts no longer say that the code activates the account or unlocks anything, in both languages.
2. **Storefront:** the `text` section is now "Text and image" (`text_image`).
3. **Store colors:** `storeColors()` in `app/helpers/global/storeColors.ts` darkens mid-tones until the text reaches 4.5:1. It replaces `textOnColor()`.
4. **Footer:** the "How it's built" link is gone.

## Built, waiting for review

| ID | Page | Route | Design | Notes | Components | Still open |
|---|---|---|---|---|---|---|
|  | Register | `/register` | `register` | None | `auth/register/` |  |
| W1 | Product page | `/s/[storeSlug]/products/[productSlug]` | `product_high_street` | 02 | `website/s/storeSlug/products/productSlug/` |  |
| C1 | Cart | `/cart` | `cart_high_street` | 01 | `website/cart/` |  |
| C2 | Checkout | `/checkout/[storeSlug]` | `checkout_high_street` | 03 | `website/checkout/storeSlug/` |  |
| C3 | Payment result | `/checkout/[storeSlug]/return` | `payment_result_high_street` | 03 | `website/checkout/storeSlug/return/` |  |
| W4 | Page not found, general error | `[...rest]`, `not-found.tsx`, `error.tsx` | `page_not_found_high_street` | 15 | `global/errors/` |  |
| W3 | Store unavailable | `/s/[storeSlug]` when suspended | `store_unavailable_rusty_spoke` | 15 | `website/shared/` |  |
| W5 | Account menu in the header | Part of `SiteHeader` | `home_signed_in_account_menu` | 16 | `global/AccountMenu.tsx` |  |
| W2 | Storefront: categories, banner, text and image, FAQ | `/s/[storeSlug]` | `copper_kettle_storefront` | 16 | `website/s/storeSlug/`, `global/storeSections/` |  |
| A1 | Set a new password | `/reset-password` | `auth_set_a_new_password` | 17 | `auth/reset-password/` |  |
| V1, V3 | **Dashboard frame** and Overview | `/vendor` | `vendor_dashboard_overview_full` | 04 | `vendorDashboard/vendor/`, frame in `global/DashboardFrame.tsx` and `vendorDashboard/shared/` | Overview connected to the API (plan 14) |
| V2 | Create store, fix and resend | `/vendor/create-store` | `vendor_create_store` | 08 | `vendorDashboard/vendor/create-store/` |  |
| V4 | Products list | `/vendor/products` | `vendor_dashboard_products` | 05 | `vendorDashboard/vendor/products/` | "Request featuring" uses the API (plan 12) |
| V5 | Add or edit product | `/vendor/products/new`, `/vendor/products/[productId]` | `vendor_dashboard_add_product` | 06 | `vendorDashboard/vendor/products/productId/` |  |
| V6 | Adjust stock | Panel in `/vendor/products` and in the product form | `vendor_dashboard_adjust_stock` | 05 | `vendorDashboard/shared/` |  |
| V7 | Orders list | `/vendor/orders` | `vendor_dashboard_orders` | 07 | `vendorDashboard/vendor/orders/` |  |
| V8 | Order details | `/vendor/orders/[orderNumber]` | `vendor_dashboard_order_details` | 07 | `vendorDashboard/vendor/orders/orderNumber/` |  |
| V9 | Balance | `/vendor/balance` | `vendor_dashboard_balance` | 09 | `vendorDashboard/vendor/balance/` | Connected to the API (plan 09) |
| V10 | Store settings | `/vendor/settings` | `vendor_dashboard_store_settings` | 08 | `vendorDashboard/vendor/settings/` |  |
| V11 | Landing page builder | `/vendor/landing-page` | `vendor_dashboard_landing_page` | 19 | `vendorDashboard/vendor/landing-page/` | Connected to the API (plan 10) |
| V12 | Store theme | `/vendor/theme` | `vendor_dashboard_store_theme` | 19 | `vendorDashboard/vendor/theme/` | Connected to the API (plan 10) |
| V13 | Coupons list | `/vendor/coupons` | `vendor_dashboard_coupons` | 20 | `vendorDashboard/vendor/coupons/` | Connected to the API (plan 11) |
| V14 | Add or edit coupon | `/vendor/coupons/new`, `/vendor/coupons/[couponId]` | `vendor_dashboard_add_coupon` | 20 | `vendorDashboard/vendor/coupons/couponId/` | Connected to the API (plan 11) |
| V15 | Newsletter subscribers | `/vendor/subscribers` | `vendor_dashboard_subscribers` | 21 | `vendorDashboard/vendor/subscribers/` | Connected to the API (plan 13) |
| D1, D7 | **Dashboard frame**, demo mode and Alerts | `/admin/alerts` | `admin_dashboard_alerts` | 10 | `adminDashboard/admin/alerts/`, frame in `global/DashboardFrame.tsx` and `adminDashboard/shared/` | Alerts and the menu's number connected to the API (plan 14) |
| D2 | Stores and review queue | `/admin/stores` | `admin_dashboard_stores` | 11 | `adminDashboard/admin/stores/` |  |
| D3 | Store details and review | `/admin/stores/[storeId]` | `admin_dashboard_store_details` | 11 | `adminDashboard/admin/stores/storeId/` | Not compared with the build notes yet |
| D5 | Orders list | `/admin/orders` | `admin_dashboard_orders` | 12 | `adminDashboard/admin/orders/` | Not compared with the build notes yet |
| D6 | Order details | `/admin/orders/[orderNumber]` | `admin_dashboard_order_details` | 12 | `adminDashboard/admin/orders/orderNumber/` | Not compared with the build notes yet |
| D8 | Payouts | `/admin/payouts` | `admin_dashboard_payouts` | 13 | `adminDashboard/admin/payouts/` | Connected to the API (plan 09). Not compared with the build notes yet |
| D9 | Users list | `/admin/users` | `admin_dashboard_users` | 13 | `adminDashboard/admin/users/` | Connected to the API (plan 14). Not compared with the build notes yet |
| D4 | Categories | `/admin/categories` | `admin_dashboard_categories` | 14 | `adminDashboard/admin/categories/` | Not compared with the build notes yet |

### Emails (P1, after the first release)

Sent from a queued job, so these are templates in the backend (`backend/resources/views/mail/`), not pages in `app/`. Built by plan 15, part A. They have no pictures; build notes 23 and 24 list where they differ from the designs.

| ID | Email | Design | Notes | Still open |
|---|---|---|---|---|
| E1 | Order confirmation | `email_order_confirmation` | 23 | The owner's look in both languages |
| E2 | Order cancelled and refunded, and the delayed refund | `email_order_cancelled_and_refunded` | 23 | The owner's look in both languages |
| E3 | Store approved | `email_store_approved` | 24 | The owner's look in both languages |
| E4 | Store not approved | `email_store_review` | 24 | The owner's look in both languages |

## Waitlist

Nothing is waiting to be built.

## Designs not to use

Earlier versions of the same page. The version in the tables above matches the design brief.

| Don't use | Use |
|---|---|
| `404_not_found` | `page_not_found_high_street` |
| `payment_result` | `payment_result_high_street` |
| `checkout_copper_kettle` | `checkout_high_street` |
