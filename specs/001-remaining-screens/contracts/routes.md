# Contract: Routes, Folders and Text

One row per screen. An agent creates exactly these and nothing else. Addresses are below `/[locale]`.

- **Components** are in `app/components/<group>/<folder>/`. **Text** is the namespace in `app/translations/{en,ar}/`.
- A page whose client components read its text file wraps its content in `<TranslationsProvider messages={pickMessages(locale, ["..."])}>` in its own `page.tsx`. Agents don't edit the layouts for this.
- Keep in the address: `q`, `page`, and the filters in the last column.
- Dashboard folders repeat `vendor/` or `admin/`, because the folder is the page's path inside its group (`AGENTS.md`).

## Website `(website)` and Auth `(auth)`

| ID | Route | Components | Text | In the address |
|---|---|---|---|---|
| W1 | `/s/[storeSlug]/products/[productSlug]` | `website/s/storeSlug/products/productSlug/` | `product` | |
| C1 | `/cart` | `website/cart/` | `cart` | |
| C2 | `/checkout/[storeSlug]` | `website/checkout/storeSlug/` | `checkout` | |
| C3 | `/checkout/[storeSlug]/return` | `website/checkout/storeSlug/return/` | `paymentResult` | `order`, `canceled` |
| W2 | `/s/[storeSlug]` | `website/s/storeSlug/`, `global/storeSections/` | `storefront` | `category` |
| W3 | `/s/[storeSlug]`, when it can't sell | `website/shared/StoreUnavailable*` | `errorPages` | |
| W4 | `[...rest]`, `not-found.tsx`, `error.tsx` | `global/errors/` | `errorPages` | |
| W5 | Part of the header | `global/` | `common` | |
| W6 | `/unsubscribe` | `website/unsubscribe/` | `unsubscribe` | `store`, `email`, `signature` |
| | `/register` | `auth/register/` | `register` | |
| A1 | `/reset-password` | `auth/reset-password/` | `resetPassword` | `email`, `token` |

## Shopper `(userDashboard)`: website header and footer, sign-in needed

| ID | Route | Components | Text | In the address |
|---|---|---|---|---|
| C4 | `/orders` | `userDashboard/orders/` | `myOrders` | `page` |
| C5 | `/orders/[orderNumber]` | `userDashboard/orders/orderNumber/` | `myOrders` | |
| C6 | `/account` | `userDashboard/account/` | `account` | |

## Vendor `(vendorDashboard)`: inside `vendor/(frame)/`, except V2

| ID | Route | Components | Text | In the address |
|---|---|---|---|---|
| V1, V3 | `/vendor` | `vendorDashboard/vendor/`, frame in `global/DashboardFrame.tsx` and `vendorDashboard/shared/` | `vendorOverview`, `vendorFrame` | |
| V2 | `/vendor/create-store` | `vendorDashboard/vendor/create-store/` | `createStore` | |
| V4, V6 | `/vendor/products` | `vendorDashboard/vendor/products/` | `vendorProducts` | `status`, `q`, `page` |
| V5 | `/vendor/products/new`, `/vendor/products/[productId]` | `vendorDashboard/vendor/products/productId/` | `productForm` | |
| V7 | `/vendor/orders` | `vendorDashboard/vendor/orders/` | `vendorOrders` | `status`, `payment`, `delivery`, `page` |
| V8 | `/vendor/orders/[orderNumber]` | `vendorDashboard/vendor/orders/orderNumber/` | `vendorOrders` | |
| V9 | `/vendor/balance` | `vendorDashboard/vendor/balance/` | `vendorBalance` | `type`, `page` |
| V10 | `/vendor/settings` | `vendorDashboard/vendor/settings/` | `storeSettings` | |
| V11 | `/vendor/landing-page` | `vendorDashboard/vendor/landing-page/` | `landingPage` | `section`, `add` |
| V12 | `/vendor/theme` | `vendorDashboard/vendor/theme/` | `storeTheme` | |
| V13 | `/vendor/coupons` | `vendorDashboard/vendor/coupons/` | `coupons` | `page` |
| V14 | `/vendor/coupons/new`, `/vendor/coupons/[couponId]` | `vendorDashboard/vendor/coupons/couponId/` | `couponForm`, `coupons` | |
| V15 | `/vendor/subscribers` | `vendorDashboard/vendor/subscribers/` | `subscribers` | `page` |

`new` and `[id]` share one form. It lives in the `[id]` folder, and `new` passes it an empty record.

## Admin `(adminDashboard)`: inside `admin/(frame)/`

| ID | Route | Components | Text | In the address |
|---|---|---|---|---|
| D1 | Frame | `global/DashboardFrame.tsx`, `adminDashboard/shared/` | `adminFrame` | |
| D11 | `/admin` | `adminDashboard/admin/` | `adminOverview` | |
| D7 | `/admin/alerts` | `adminDashboard/admin/alerts/` | `alerts` | `state`, `page` |
| D2 | `/admin/stores` | `adminDashboard/admin/stores/` | `adminStores` | `status`, `q`, `page` |
| D3 | `/admin/stores/[storeId]` | `adminDashboard/admin/stores/storeId/` | `adminStores` | |
| D5 | `/admin/orders` | `adminDashboard/admin/orders/` | `adminOrders` | `store`, `status`, `payment`, `delivery`, `page` |
| D6 | `/admin/orders/[orderNumber]` | `adminDashboard/admin/orders/orderNumber/` | `adminOrderDetails` | |
| D8 | `/admin/payouts` | `adminDashboard/admin/payouts/` | `payouts` | `store`, `page` |
| D9 | `/admin/users` | `adminDashboard/admin/users/` | `users` | `q`, `page` |
| D4 | `/admin/categories` | `adminDashboard/admin/categories/` | `categories` | |
| D10 | `/admin/featured` | `adminDashboard/admin/featured/` | `featured` | `q` |

## Clash to avoid

Alerts uses `state` for open and resolved (the API's name). The development switch from research R6 is
therefore called **`mock`**, not `state`: `/en/admin/alerts?mock=failed`.

A namespace near 300 lines is split in two (`adminOrders`, `adminOrderDetails`). L0 registers the new name.
