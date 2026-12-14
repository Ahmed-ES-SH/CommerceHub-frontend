# Screens: finished and waitlist

Checked against the code on 2026-12-13. Update this file in the same commit that lands a page.

- **Design** is a folder in `screens/html_screens/`. **Notes** is the number of the file in `screens/docs/build-notes/`.
- **Finished** means the interface is built in English and Arabic. It runs on mock data: nothing is connected to the API yet.
- **Level** is the suggested delegation level for the interface only (see `AGENTS.md`). Connecting auth, cart, checkout or payments is separate L1 work.
- Routes are below `/[locale]`. Routes marked * are suggestions, because the PRD only fixes `/vendor` and `/admin`.

| | Finished | Waiting |
|---|---|---|
| Website | 4 | 9 |
| Auth | 3 | 2 |
| Shopper | 0 | 3 |
| Vendor dashboard | 0 | 14 |
| Admin dashboard | 0 | 10 |
| Emails | 0 | 4 |
| **Total** | **7** | **42** |

## Finished

| Page | Route | Design | Components | Still to fix |
|---|---|---|---|---|
| Home | `/` | `design-drafts/home-draft-6-high-street.html` | `website/home/` | |
| Search results | `/search` | None | `website/search/` | |
| Store directory | `/stores` | None | `website/stores/` | |
| Storefront | `/s/[storeSlug]` | `copper_kettle_storefront` shows the new sections only | `website/s/storeSlug/` | Four sections are missing, see W2 |
| Sign in | `/login` | `sign_in` | `auth/login/` | |
| Forgot password | `/forgot-password` | `forgot_password` | `auth/forgot-password/` | |
| Verify email | `/verify-email` | `verify_email` | `auth/verify-email/` | Wrong texts, see fix 1 |

### Fixes in finished pages

From `screens/docs/DECISIONS.md`. All four are still open in the code.

1. **Verify email:** the texts say the code activates the account and unlocks bags and store tools. Buying doesn't need a confirmed email, so `formHint`, `metaDescription`, `doneBody` and `steps.start.body` must change in both `auth.json` files.
2. **Storefront:** turn the `text` section into "Text and image" (do it with W2).
3. **`textOnColor()`:** make mid-tone store colors slightly darker, so the text reaches 4.5:1.
4. **Footer:** hide "How it's built" until the case study is public. It links to `/about`, which doesn't exist.

## Waitlist

In build order. P0 is needed for the first release, P1 comes after it.

### 1. Buying journey and website (P0)

| ID | Page | Route | Design | Notes | Level |
|---|---|---|---|---|---|
| | Register | `/register` | `register` | None | L2 |
| W1 | Product page | `/s/[storeSlug]/products/[productSlug]` | `product_high_street` | 02 | L2 |
| C1 | Cart | `/cart` | `cart_high_street` | 01 | L2 |
| C2 | Checkout | `/checkout/[storeSlug]` | `checkout_high_street` | 03 | L2 |
| C3 | Payment result | `/checkout/[storeSlug]/return` | `payment_result_high_street` | 03 | L3 |
| W4 | Page not found, general error | `not-found.tsx`, `error.tsx` | `page_not_found_high_street` | 15 | L3 |
| W3 | Store unavailable | `/s/[storeSlug]` when suspended | `store_unavailable_rusty_spoke` | 15 | L3 |
| W5 | Account menu in the header | Part of `SiteHeader` | `home_signed_in_account_menu` | 16 | L3 |
| W2 | Storefront: categories, banner, text and image, FAQ | `/s/[storeSlug]` | `copper_kettle_storefront` | 16 | L2 |
| A1 | Set a new password | `/reset-password` | `auth_set_a_new_password` | 17 | L3 |

### 2. Vendor dashboard (P0)

Build the frame first. Every other vendor page depends on its navigation, store status banners and status badges.

| ID | Page | Route | Design | Notes | Level |
|---|---|---|---|---|---|
| V1, V3 | **Dashboard frame** and Overview | `/vendor` | `vendor_dashboard_overview_full` | 04 | L2 |
| V2 | Create store, fix and resend | `/vendor/create-store`* | `vendor_create_store` | 08 | L2 |
| V4 | Products list | `/vendor/products`* | `vendor_dashboard_products` | 05 | L3 |
| V6 | Adjust stock | Dialog or page under products* | `vendor_dashboard_adjust_stock` | 05 | L3 |
| V5 | Add or edit product | `/vendor/products/new`* | `vendor_dashboard_add_product` | 06 | L2 |
| V7 | Orders list | `/vendor/orders`* | `vendor_dashboard_orders` | 07 | L3 |
| V8 | Order details | `/vendor/orders/[orderNumber]`* | `vendor_dashboard_order_details` | 07 | L2 |
| V9 | Balance | `/vendor/balance`* | `vendor_dashboard_balance` | 09 | L3 |
| V10 | Store settings | `/vendor/settings`* | `vendor_dashboard_store_settings` | 08 | L2 |

### 3. Admin dashboard (P0)

Build the frame first here too. Reuse the vendor frame and badges through `app/components/global/`.

**2026-12-14:** all eight rows below are built on sample data and reviewed by L0. They stay here until the owner has looked at them in `/en` and `/ar`.

| ID | Page | Route | Design | Notes | Level |
|---|---|---|---|---|---|
| D1, D7 | **Dashboard frame**, demo mode and Alerts | `/admin/alerts`* | `admin_dashboard_alerts` | 10 | L2 |
| D2 | Stores and review queue | `/admin/stores`* | `admin_dashboard_stores` | 11 | L3 |
| D3 | Store details and review | `/admin/stores/[storeId]`* | `admin_dashboard_store_details` | 11 | L2 |
| D5 | Orders list | `/admin/orders`* | `admin_dashboard_orders` | 12 | L3 |
| D6 | Order details | `/admin/orders/[orderNumber]`* | `admin_dashboard_order_details` | 12 | L2 |
| D8 | Payouts | `/admin/payouts`* | `admin_dashboard_payouts` | 13 | L2 |
| D9 | Users list | `/admin/users`* | `admin_dashboard_users` | 13 | L3 |
| D4 | Categories | `/admin/categories`* | `admin_dashboard_categories` | 14 | L2 |

### 4. After the first release (P1)

| ID | Page | Route | Design | Notes | Level |
|---|---|---|---|---|---|
| C4 | My orders | `/orders`* | `my_orders_mona_hassan` | 18 | L3 |
| C5 | Order details | `/orders/[orderNumber]`* | `order_details_copper_kettle` | 18 | L2 |
| C6 | Account settings | `/account`* | `account_settings_mona_hassan` | 17 | L2 |
| W6 | Newsletter unsubscribe | `/unsubscribe`* | `newsletter_unsubscribe_copper_kettle` | 21 | L3 |
| V11 | Landing page builder | `/vendor/landing-page`* | `vendor_dashboard_landing_page` | 19 | L2 |
| V12 | Store theme | `/vendor/theme`* | `vendor_dashboard_store_theme` | 19 | L2 |
| V13 | Coupons list | `/vendor/coupons`* | `vendor_dashboard_coupons` | 20 | L3 |
| V14 | Add or edit coupon | `/vendor/coupons/[couponId]`* | `vendor_dashboard_add_coupon` | 20 | L2 |
| V15 | Newsletter subscribers | `/vendor/subscribers`* | `vendor_dashboard_subscribers` | 21 | L3 |
| D10 | Featured products | `/admin/featured`* | `admin_dashboard_featured_products` | 14 | L2 |
| D11 | Overview | `/admin` | `admin_dashboard_overview` | 22 | L3 |

### 5. Emails (P1)

Sent from a queued job, so these are templates for the backend, not pages in `app/`.

| ID | Email | Design | Notes |
|---|---|---|---|
| E1 | Order confirmation | `email_order_confirmation` | 23 |
| E2 | Order cancelled and refunded | `email_order_cancelled_and_refunded` | 23 |
| E3 | Store approved | `email_store_approved` | 24 |
| E4 | Store not approved | `email_store_review` | 24 |

## Designs not to use

Earlier versions of the same page. The version in the waitlist matches the design brief.

| Don't use | Use |
|---|---|
| `404_not_found` | `page_not_found_high_street` |
| `payment_result` | `payment_result_high_street` |
| `checkout_copper_kettle` | `checkout_high_street` |
