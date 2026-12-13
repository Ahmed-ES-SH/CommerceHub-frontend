# Stitch briefs: the full list

24 briefs for every screen in [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Each brief has one or two pages, with one prompt for each page.

## How to use them

1. Run them in number order. Then every page that a later prompt reuses is already approved.
2. Open the brief and do the steps under "Before you start".
3. Paste one prompt, fix the result until it looks right, then paste the next one.
4. Save the result in the folder named at the end of the brief.

Every page is one normal web page in English, 1440px wide. The emails are 640px wide, in the middle of that page. The states, mobile layout and Arabic text are in [build-notes](../build-notes/), in a file with the same name. Don't paste the build notes into Stitch. The answers to the open questions are in [DECISIONS.md](../DECISIONS.md).

**Start with the pages in bold.** The other pages in the same Stitch project copy their look, so take the most time with these.

P0 is needed for the first release. P1 comes after it.

## Stitch project "CommerceHub website"

| Brief | Pages | Priority | Approve first |
|---|---|---|---|
| [1](01-cart.md) | **Cart** | P0 | Nothing |
| [2](02-product.md) | Product page | P0 | 1 |
| [3](03-checkout-and-payment-result.md) | Checkout, Payment result | P0 | 1 |
| [15](15-store-unavailable-and-page-not-found.md) | Store unavailable, Page not found | P0 | 1 |
| [16](16-storefront-sections-and-signed-in-header.md) | Storefront with four new sections, Account menu in the header | P0 | 1 |
| [17](17-new-password-and-account-settings.md) | Set a new password (P0), Account settings (P1) | P0, P1 | 1, 3 |
| [18](18-my-orders-and-order-details.md) | My orders, Order details | P1 | 1, 3 |
| [21](21-subscribers-and-unsubscribe.md), prompt 2 | Newsletter unsubscribe | P1 | 1, 2 |

## Stitch project "CommerceHub vendor"

| Brief | Pages | Priority | Approve first |
|---|---|---|---|
| [4](04-vendor-frame-and-overview.md) | **Overview, with the dashboard frame** | P0 | Nothing |
| [5](05-products-list-and-adjust-stock.md) | Products list, Adjust stock | P0 | 4 |
| [6](06-add-or-edit-product.md) | Add product | P0 | 4 |
| [7](07-vendor-orders-and-order-details.md) | Orders, Order details | P0 | 4 |
| [8](08-create-store-and-store-settings.md) | Create store, Store settings | P0 | 4 |
| [9](09-vendor-balance.md) | Balance | P0 | 4 |
| [19](19-landing-page-builder-and-store-theme.md) | Landing page builder, Store theme | P1 | 4, 8 |
| [20](20-coupons-and-coupon-form.md) | Coupons, Edit coupon | P1 | 4 |
| [21](21-subscribers-and-unsubscribe.md), prompt 1 | Newsletter subscribers | P1 | 4 |

## Stitch project "CommerceHub admin"

| Brief | Pages | Priority | Approve first |
|---|---|---|---|
| [10](10-admin-frame-and-alerts.md) | **Alerts, with the dashboard frame** | P0 | 4 |
| [11](11-admin-stores-and-store-details.md) | Stores, Store details | P0 | 8, 10 |
| [12](12-admin-orders-and-order-details.md) | Orders, Order details | P0 | 7, 10 |
| [13](13-admin-payouts-and-users.md) | Payouts, Users | P0 | 10 |
| [14](14-admin-categories-and-featured-products.md) | Categories (P0), Featured products (P1) | P0, P1 | 10 |
| [22](22-admin-overview.md) | Overview | P1 | 10, 11 |

## Stitch project "CommerceHub emails"

| Brief | Pages | Priority | Approve first |
|---|---|---|---|
| [23](23-order-emails.md) | **Order confirmation**, Order cancelled and refunded | P1 | 3 |
| [24](24-store-emails.md) | Store approved, Store not approved | P1 | 8, 23 |
