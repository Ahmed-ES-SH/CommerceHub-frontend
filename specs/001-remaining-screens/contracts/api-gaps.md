# Contract: What the API Doesn't Send Yet

Collected from the "Good to know" parts of the build notes and the backend's contracts. None of it blocked
building the screens on sample data. Each must be settled before its page is connected.

| Screen | Missing | Notes |
|---|---|---|
| W2 | Nothing now. `product_grid` and the field names are already in the backend plan | 16 |
| W3 | The closed store's color and typeface | 15 |
| A1 | A reset link can't be checked before sending | 17 |
| V2, V10 | A store photo. Laravel has no column, endpoint or public field, so both pages hide it | Plan 05, D1 |
| V10 | `product_count` of the seller's store counts products of every status, so the directory preview can show more than shoppers see | Plan 05 |
| V10 | A demo flag on the store. The page uses `me.is_demo`, so it offers "Delete store" for a demo store owned by another account, and Laravel refuses it | Plan 05 |
| D2, D11 | The store list and the platform stats send no product photos, so the review queue and the Overview's waiting and top stores show a logo or an icon. Store details has them (`window_photos`) | 11, 22, plan 06 |
| D5 | The order list's `meta.oldest_failed_refund` doesn't say that the refund was stopped, so the failed-refund panel can't say it and sends the admin to Stripe | Plan 14 |
| Home, /stores, W1, W2 | Store `category`, store hero image, store status and product `icon` (frontend-only fallbacks in `catalogFallback.ts`; the cart, checkout, payment result and order pages show a stand-in icon too) | Plan 02 |
| /stores | `GET /stores/{slug}/categories`: the category filter fetches every store's products | Plan 02 |
| /search | `store` and `sort` params on `GET /api/search`: `/search` applies `?store=` and `?sort=` to the current API page only (exact for 20 or fewer matches) | Plan 02 |
| Home, /stores, W1, W2 | When the API is down, the home page and `/stores` show no stores, and store and product pages show "not found", for about 5 minutes (open owner decision) | Plan 02 |

Closed by plan 05: the web address check (`GET /api/store-slugs/{slug}`), deleting a store, color and typeface on
Create store, why a store was suspended (`status_reason`), the refresh of public pages (`/api/revalidate`), and
darkening a chosen color on the site (`mapTheme()` derives the colors with `storeColors()`), and a tab left open for a
deleted store changing the next one (`store_id`).

Closed by plan 06: the admin's store list and details (`GET /api/admin/stores` and `/{id}`), suspend and reactivate,
the total paid out on Store details (`balance.paid_out_cents`) and up to three product photos there (`window_photos`).

Closed by plan 07: uploading photos before the product is saved (V5: the browser keeps them and sends them on save, after
deleting the removed ones, so no endpoint was needed), photo ids, the product list's stock filters, counts, sorts and prices, one
stock change for several options (`POST /api/vendor/products/{id}/stock-adjustments`), a product's stock history
(`product_id`, `on_hand_changed`), the refusal to delete an ordered product (`PRODUCT_IN_ORDERS`), a tab left open
for a deleted store changing the next one's products (`store_id`), and renaming an option kind on a product with 3
option names (V5: closed by the option-renames endpoint, `POST /api/vendor/products/{id}/option-renames`).

Closed by plan 08: "View this order" (C3), the order list's product names, item counts, photos and store look (C4), the
counts and photos of "Your orders" (C6), the search, sorts, counts and neighbours of the order pages, the seller's share,
and the reason of a failed refund and the alerts on the admin's order.

Closed by plan 09: all store balances in one request with the three totals (D8, `GET /api/admin/store-balances`), the
payout list filtered by the store's web address (`GET /api/admin/payouts`), recording a payout, and on Balance (V9) the
four numbers of "How it adds up", the release days, the refunds behind a debt, the order total and fee of a sale, the
reference and note of a payout, the sorts and the count per filter.

Closed by plan 10: when the landing page's draft was saved (`draft_saved_at`; the builder compares the draft with the
published sections itself), the chosen products and categories that shoppers can't see (`hidden_products`,
`unused_categories` of `GET /api/vendor/page`), and on the store page its categories and product photos
(`GET /api/stores/{slug}/page-data`).

Closed by plan 11: why a coupon code is refused at checkout (C2: `details.reason`, and `coupon.reason` in the quote), and
for the coupon pages (V13, V14) one coupon by its id, the result of deleting (`204`, or `200` with the coupon), the count
per status, the last order with a coupon, the checkout preview and the example cart's two receipts
(`GET /api/vendor/coupons/example`).

Closed by plan 12: finding a product on sale by name with its featured state (D10,
`GET /api/admin/products`), the admin's two lists with the queue's total (`GET /api/admin/featured`), the decisions
(`POST /api/admin/products/{id}/featured`) and the seller's request (`POST /api/vendor/products/{id}/featured-nomination`).

Closed by plan 13: the latest sign-up on every page of the subscriber list (V15, `meta.latest_at`), the
search by email, and on Unsubscribe (W6) the store's look (its public card comes with the link's answer) and the
website page behind the link in the file.

Closed by plan 14: the seller's revenue, best sellers and low stock (V3, `GET /api/vendor/stats`; the
orders by status come with the order list) and whether the seller published a page of their own
(`is_published_by_seller`); the platform's totals, paid out, store balances and top stores with their commission (D11,
`GET /api/admin/stats`); the alert list with its customer, amounts, payment status and counts, and the menu's number
(D7, `GET /api/admin/alerts` and `/count`); the users with their joined date, orders, store and counts per role (D9,
`GET /api/admin/users`).

Closed by plan 15, part A (not merged yet): the saved language (C6, `locale` on `GET` and `PATCH /api/me`). Saved
addresses are not in this release, and the account page's panel of invented ones is gone.

Hand this list to the backend plan (T076). Emails E1 to E4 (build notes 23 and 24) are built in the backend by plan 15,
part A, not merged yet.
