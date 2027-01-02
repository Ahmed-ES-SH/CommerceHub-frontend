# Tasks: The Remaining Screens

**Input**: Design documents from `specs/001-remaining-screens/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md)

**Tests**: none were asked for. Each page is checked as in `quickstart.md`.

**Since then**: every screen is connected to the API, and `lib/global/mockData/` and the `?mock=` review states are gone (plan 16, on `feat/final-check`, 2027-01-01), so some files and names a task gives no longer exist.

## How to read a task

`- [ ] ID [P] [Story] Level. What to do, in which files. Design · Notes`

- **Mark**: `[ ]` is not built, `[~]` is built and waiting for the checks and the owner's look, `[x]` is done.
- **[P]**: can run beside other [P] tasks of its phase, because they share no files.
- **Level**: L0 is Claude Code, L2 to L4 are delegated (`AGENTS.md`).
- **Design** is a folder in `screens/html_screens/`. **Notes** is a file number in `screens/docs/build-notes/`.
- **Folders, addresses and text files** come from `contracts/routes.md`. Short paths here start at `app/`, and `C/` means `app/components/`.
- **Every page task includes** all states in its notes, both languages, the mobile layout, sample data behind helpers (`contracts/ui-data.md`) and the `?mock=` names for its states (both since removed).
- **Done** means reviewed by L0, seen by the owner in both languages, and moved to Finished in `screens/SCREENS-STATUS.md`.

## Progress

**Checked against the code on 2026-12-15: 74 of 77 tasks are built. Next: T074, T076 and T077, which need the owner.**

| Phase | Built | Not built |
|---|---|---|
| 1. Setup | 2 of 2 | |
| 2. Foundation | 13 of 13 | |
| 3. Story 1, buy from a store | 6 of 6 | |
| 4. Story 2, account and no dead ends | 6 of 6 | |
| 5. Story 3, a complete storefront | 3 of 3 | |
| 6. Story 4, open and run a store | 13 of 13 | |
| 7. Story 5, keep the marketplace running | 10 of 10 | |
| 8. Story 6, follow an order | 4 of 4 | |
| 9. Story 7, grow a store | 9 of 9 | |
| 10. Story 8, see the whole marketplace | 4 of 4 | |
| 11. Finish | 4 of 7 | T074, T076, T077 |

- This check looked for each task's files in the code. It didn't go through every state of every page.
- The `[~]` tasks become `[x]` after the light checks in `quickstart.md` and the owner's look in `/en` and `/ar`.
- Every screen of the first release is built. T048 to T053 have not been compared with their build notes yet.
- T054 to T057 were compared with notes 17, 18 and 21 on 2026-12-14, and the gaps were closed. The owner checked the pages the same day, so phase 8 is done.
- T058 to T066 were compared with notes 19, 20 and 21 on 2026-12-15 by reading the code. They wait for the owner's look in `/en` and `/ar`.
- T067 to T070 were reviewed against notes 04, 05, 14 and 22 on 2026-12-15 by reading the code, and the light checks pass. The owner approved them the same day, so phase 10 is done.
- T071, T072, T073 and T075 were reviewed on 2026-12-15 by reading the code, and the light checks pass. T071 also turned on the coupon field at checkout, because sellers can make coupons now. T071 to T073 wait for the owner's look (T074).

---

## Phase 1: Setup

- [x] T001 Owner. Answer R1, R2 and R3 in `specs/001-remaining-screens/plan.md`
- [x] T002 Owner. Run `npm install react-hook-form zod @hookform/resolvers`, which changes `package.json` and `package-lock.json`

---

## Phase 2: Foundation (blocks every story)

**T003 to T007 run one after another, with no other work in progress:** they touch many files.

- [~] T003 L4. Move the catalog without changing it: `lib/website/types.ts` to `lib/global/catalogTypes.ts`, and `lib/website/mockData/`, `productIcons.ts` and `studioOptions.ts` to `lib/global/`. Update every import (R4)
- [~] T004 L3. Move what a second area needs to `C/global/` and `hooks/global/`: `SiteHeader`, `SiteFooter`, `CartProvider`, `ToastProvider`, `Toast`, `HeaderCartLink`, `Money`, `PillLink`, `ProductIcon`, `StoreName`, `StoreHeading`, `StoreShutter`, `BagShape`, with the hooks and helpers they import, `lib/website/cartStore.ts` to `lib/global/cartStore.ts`, and `storeThemeStyle` and `storeNameSizes` to `helpers/global/`
- [~] T005 L4. Move `lib/website/routes.ts` to `lib/global/routes.ts` and add every address in `contracts/routes.md`
- [~] T006 L2. `C/global/TranslationsProvider.tsx`, `hooks/global/useTranslations.tsx` reads from it, and each layout in `app/[locale]/` passes the namespaces its pages share. A page with its own text file wraps its content in a second provider in its `page.tsx`. Callers don't change
- [~] T007 L4. Create every text file in `contracts/routes.md`, plus `status.json`, in `translations/en/` and `translations/ar/` with `metaTitle` and `metaDescription`, and register them in `lib/global/translations.ts`
- [~] T008 [P] L2. `lib/global/orderTypes.ts` with `Order.status`, `Order.payment_status`, `Order.fulfillment_status`, `Order.totals`, `Order.shipping_address`, `Order.reserved_until` and `Order.history[]` as in `data-model.md`, and one set of sample orders in `lib/global/mockData/orders/`, with the orders named in notes 03, 04, 07, 12 and 18
- [~] T009 [P] L3. `C/global/StatusBadge.tsx` for the order, payment, delivery and store statuses (`data-model.md` `Order.status`, `Order.payment_status`, `Order.fulfillment_status`, `Store.status`), with texts in `translations/{en,ar}/status.json`. Notes 04
- [~] T010 [P] L3. `C/global/ConfirmDialog.tsx` and `C/global/FormDialog.tsx` on the native `<dialog>`, from the pattern in `C/auth/login/LoginDemoDialog.tsx`: focus goes in and comes back, Escape closes, busy state, error line
- [~] T011 [P] L3. Form parts in `C/global/form/`: text, textarea, money, select, switch and choice-card fields, an error summary with links, a save bar, and `hooks/global/useUnsavedChanges.tsx` ("Leave without saving?"). `C/auth/shared/AuthField.tsx` becomes a thin wrapper
- [~] T012 [P] L2. Sample session: `lib/global/mockSession.ts`, `hooks/global/useSession.tsx` (`data-model.md` `Session`), set by `helpers/global/mockSignIn.ts`. With the `SWAP POINT` comment from R5
- [~] T013 [P] L3. List parts: `helpers/global/getMockScenario.ts` (R6, development only), and `ListPagination`, `LoadError`, `EmptyPanel` in `C/global/`. `Toast` also works without a link, which the dashboards need
- [~] T014 [P] L2. `helpers/global/storeColors.ts` works out all colors from `Store.theme.primary_color` (`data-model.md`), and `helpers/global/textOnColor.ts` darkens mid-tones until text reaches 4.5:1. Fix 3 in `SCREENS-STATUS.md`, `DESIGN.md` Store colors
- [~] T015 [P] L4. Fixes 1 and 4 in `SCREENS-STATUS.md`: the Verify email texts in `translations/{en,ar}/auth.json`, and no "How it's built" link in `C/global/SiteFooter.tsx`

**Checkpoint**: the seven finished pages look the same as before, in both languages.

---

## Phase 3: User Story 1 - Buy from a store (P1) 🎯 First milestone

**Goal**: from a storefront to a payment result.

**Independent test**: buy one product from each of two stores and pay for one bag.

- [~] T016 [P] [US1] L2. W1 Product page in `C/website/s/storeSlug/products/productSlug/`: photos, options, live stock, quantity (`data-model.md` `CartLine.qty`), old price, no-photo and simple product. `MAX_LINE_QTY` in `lib/global/cartStore.ts` goes from 99 to 10. Design `product_high_street` · Notes 02
- [~] T017 [US1] L2. C1 Cart in `C/website/cart/`: one bag per store, quantity, remove, empty cart. After T016, because both change the cart. Design `cart_high_street` · Notes 01
- [~] T018 [US1] L3. Cart problems and the "We combined your two carts" notice in `C/website/cart/`, from `data-model.md` `CartAdjustment.type` and `CartStoreGroup.can_sell`. Notes 01
- [~] T019 [US1] L2. C2 Checkout in `C/website/checkout/storeSlug/`: address form (`data-model.md` `Order.shipping_address`), order summary with ready totals, missing fields, mobile summary. Design `checkout_high_street` · Notes 03
- [~] T020 [US1] L2. Coupon states and the six problems in `C/website/checkout/storeSlug/`. The coupon field has one switch to hide it, because coupons come later. Notes 03
- [~] T021 [P] [US1] L3. C3 Payment result in `C/website/checkout/storeSlug/return/`: confirmed and the six other outcomes. "See order" stays on this page until C5 exists. Design `payment_result_high_street` · Notes 03

**Checkpoint**: first milestone. The owner walks through it in both languages.

---

## Phase 4: User Story 2 - Account and no dead ends (P1)

**Goal**: register, reset, menu, and a helpful page for everything that goes wrong.

**Independent test**: both kinds of registration, then a wrong address, product and store.

- [~] T022 [P] [US2] L2. Register in `C/auth/register/`, shopper and vendor (`data-model.md` `User.name`, `User.email`, `User.password`, `Store.name`, `Store.theme.primary_color`, `Store.theme.font`). L0 first writes its states into the brief, based on Sign in. Leave out "Save favorites". Design `register` · Notes: none
- [~] T023 [US2] L3. W5 Account menu in `C/global/AccountMenu.tsx`, used by `C/global/SiteHeader.tsx`: items per role, "not known yet", signing out, demo line, and the phone menu for signed-out visitors. Later pages stay hidden. Design `home_signed_in_account_menu` · Notes 16
- [~] T024 [P] [US2] L3. W4 Page not found in `C/global/errors/`, with `[...rest]/page.tsx` and `not-found.tsx` in `app/[locale]/(website)/` and `app/[locale]/not-found.tsx` (R7). Three texts. `StoreNotFound.tsx` gets the new layout. Design `page_not_found_high_street` · Notes 15
- [~] T025 [US2] L3. W4 General error in `C/global/errors/` and `app/[locale]/(website)/error.tsx`, with `retry` (R9) and a fixed street. After T024. Notes 15
- [~] T026 [US2] L3. W3 Store unavailable in `C/website/shared/`, shown by the storefront and product routes when `data-model.md` `Store.status` isn't `active`. After T016. Design `store_unavailable_rusty_spoke` · Notes 15
- [~] T027 [P] [US2] L3. A1 Set a new password in `C/auth/reset-password/` (`data-model.md` `User.password`): checking, form, changed, link expired. Design `auth_set_a_new_password` · Notes 17

---

## Phase 5: User Story 3 - A complete storefront (P1)

**Goal**: all eight section types.

**Independent test**: Copper Kettle with every section, then the two pale stores.

- [~] T028 [US3] L2. Bring the built sections to `data-model.md` "Landing page section": `heading` and `subheading` in the hero, the `text` type becomes `text_image` without a photo (fix 2), in `C/website/s/storeSlug/storeSectionSchemas.ts`, `storeSectionRegistry.tsx` and the sample pages. The checks become Zod schemas in `lib/global/storeSections/`, so the builder can use them
- [~] T029 [US3] L2. W2 Categories grid in `C/website/s/storeSlug/`, and the product grid's filter kept in `?category=`, with focus and the screen reader message. Design `copper_kettle_storefront` · Notes 16
- [~] T030 [US3] L3. W2 Banner, Text and image, and FAQ in `C/website/s/storeSlug/` (`data-model.md` `Section.cta_label`, `Section.cta_href`, `Section.image_side`). Same design · Notes 16

---

## Phase 6: User Story 4 - Open and run a store (P2)

**Goal**: the vendor dashboard of the first release.

**Independent test**: create a store, add a product with options, deliver an order.

- [~] T031 [US4] L2. V1 Frame: `C/global/DashboardFrame.tsx`, navigation and store banners in `C/vendorDashboard/shared/`, `app/[locale]/(vendorDashboard)/vendor/(frame)/layout.tsx`. Four looks for `data-model.md` `Store.status`, the mobile menu, "Account" from T023. Landing page, Coupons and Subscribers stay hidden. Design `vendor_dashboard_overview_full` · Notes 04
- [~] T032 [US4] L2. Vendor sample data and types in `lib/dashboard/`: products with stock, balance and store details for Copper Kettle, in agreement with T008. Read helpers in `helpers/dashboard/`
- [~] T033 [P] [US4] L2. V3 Overview in `C/vendorDashboard/vendor/`, with the brand new store. Design `vendor_dashboard_overview_full` · Notes 04
- [~] T034 [P] [US4] L2. V2 Create store, and fix and resend, in `C/vendorDashboard/vendor/create-store/`, outside the frame (`data-model.md` `Store.name`, `Store.slug`, `Store.description`, `Store.logo`, `Store.theme.primary_color`). Live preview with T014. Design `vendor_create_store` · Notes 08
- [~] T035 [P] [US4] L3. V4 Products in `C/vendorDashboard/vendor/products/`: filters, row menu, archive and delete dialogs. Design `vendor_dashboard_products` · Notes 05
- [~] T036 [US4] L3. V6 Adjust stock, a panel in `C/vendorDashboard/vendor/products/` (`data-model.md` `StockAdjustment.delta`, `Variant.available`). After T035. Design `vendor_dashboard_adjust_stock` · Notes 05
- [~] T037 [US4] L2. V5 Product form, part 1 in `C/vendorDashboard/vendor/products/productId/`: details, status, one version, saving, messages (`data-model.md` `Product.name`, `Product.slug`, `Product.category_id`, `Product.status`, `Variant.sku`, `Variant.price_cents`, `Variant.compare_at_price_cents`, `Variant.on_hand`). Design `vendor_dashboard_add_product` · Notes 06
- [~] T038 [US4] L2. V5 Product form, part 2: several options and their table (`data-model.md` `Variant.attributes`, `Product.variants`), archive and bring back, switch to one version. Same folder · Notes 06
- [~] T039 [US4] L2. V5 Product form, part 3: photos with order, upload errors and limits (`data-model.md` `Product.images`), and editing a saved product with Adjust stock from T036. Same folder · Notes 06
- [~] T040 [P] [US4] L3. V7 Orders in `C/vendorDashboard/vendor/orders/`: three filters, "Next to prepare". Design `vendor_dashboard_orders` · Notes 07
- [~] T041 [US4] L2. V8 Order details in `C/vendorDashboard/vendor/orders/orderNumber/`: the ten states, delivery steps, receipt, timeline. "Cancel and refund" has one switch to hide it. After T040. Design `vendor_dashboard_order_details` · Notes 07
- [~] T042 [P] [US4] L3. V9 Balance in `C/vendorDashboard/vendor/balance/`: hold bar, negative balance, example sale, history (`data-model.md` `Balance`, `LedgerEntry`). Design `vendor_dashboard_balance` · Notes 09
- [~] T043 [P] [US4] L2. V10 Store settings in `C/vendorDashboard/vendor/settings/`: details, logo, locked address, status panel, and Delete store with its three cases (`data-model.md` `Store.name`, `Store.description`, `Store.logo`). Design `vendor_dashboard_store_settings` · Notes 08

**Checkpoint**: on every page of a suspended store, only delivery can change.

---

## Phase 7: User Story 5 - Keep the marketplace running (P2)

**Goal**: the admin dashboard of the first release.

**Independent test**: review a store, resolve an alert, record a payout, then repeat as the demo admin.

- [~] T044 [US5] L2. D1 Frame: `C/adminDashboard/shared/` and `app/[locale]/(adminDashboard)/admin/(frame)/layout.tsx` on `DashboardFrame` (T031): demo strip, alert count, the `DEMO_READ_ONLY` message. `/admin` opens Stores. Design `admin_dashboard_alerts` · Notes 10
- [~] T045 [US5] L2. Admin sample data and types in `lib/dashboard/`: stores in each status, alerts, balances, payouts, users, categories with both names, hidden people for the demo. In agreement with T008 and T032. Read helpers in `helpers/dashboard/`. Notes 10 to 14
- [~] T046 [P] [US5] L2. D7 Alerts in `C/adminDashboard/admin/alerts/`: open and resolved, the shared resolve dialog in `C/adminDashboard/shared/` (`data-model.md` `Alert.type`, `Alert.resolution_note`). Design `admin_dashboard_alerts` · Notes 10
- [~] T047 [P] [US5] L3. D2 Stores in `C/adminDashboard/admin/stores/`: review queue, list, search. Design `admin_dashboard_stores` · Notes 11
- [~] T048 [US5] L2. D3 Store details in `C/adminDashboard/admin/stores/storeId/`: four statuses, four dialogs, history (`data-model.md` `Store.rejection_reason`, `Store.updated_at`). After T047. Design `admin_dashboard_store_details` · Notes 11
- [~] T049 [P] [US5] L3. D5 Orders in `C/adminDashboard/admin/orders/`: four filters, the two top panels. Design `admin_dashboard_orders` · Notes 12
- [~] T050 [US5] L2. D6 Order details in `C/adminDashboard/admin/orders/orderNumber/`: states, alert panel with the dialog from T046, where the money is, timeline. Cancel has one switch to hide it. After T046 and T049. Design `admin_dashboard_order_details` · Notes 12
- [~] T051 [P] [US5] L2. D8 Payouts in `C/adminDashboard/admin/payouts/`: form, question, balances, history (`data-model.md` `Payout.amount_cents`, `Payout.reference`, `Payout.note`). Design `admin_dashboard_payouts` · Notes 13
- [~] T052 [P] [US5] L3. D9 Users in `C/adminDashboard/admin/users/`: read-only list, search, hidden people. Design `admin_dashboard_users` · Notes 13
- [~] T053 [P] [US5] L2. D4 Categories in `C/adminDashboard/admin/categories/`: tree, form with preview, hide, show, delete (`data-model.md` `Category.name`, `Category.name_ar`, `Category.parent_id`, `Category.is_active`). Design `admin_dashboard_categories` · Notes 14

**Checkpoint**: every first-release screen is done.

---

## Phase 8: User Story 6 - Follow an order (P3)

**Goal**: the shopper's own pages.

**Independent test**: open an order in each of its eleven states.

- [x] T054 [US6] L3. `app/[locale]/(userDashboard)/layout.tsx` with the website header and footer, and C4 My orders in `C/userDashboard/orders/`. Show "My orders" in the account menu and on Store unavailable. Design `my_orders_mona_hassan` · Notes 18
- [x] T055 [US6] L2. C5 Order details in `C/userDashboard/orders/orderNumber/`: eleven states, both cancel dialogs, timeline. No fee or seller's share in the data. Link "See order" from C3. After T054. Design `order_details_copper_kettle` · Notes 18
- [x] T056 [US6] L2. C6 Account settings in `C/userDashboard/account/`: details, password, language, orders, store, demo account (`data-model.md` `User.name`, `User.email`, `User.password`). Show it in the account menu. After T054. Design `account_settings_mona_hassan` · Notes 17
- [x] T057 [P] [US6] L3. W6 Unsubscribe in `C/website/unsubscribe/`: question, done, invalid link, closed store. `noindex` and no referrer. Design `newsletter_unsubscribe_copper_kettle` · Notes 21

---

## Phase 9: User Story 7 - Grow a store (P3)

**Goal**: the seller's marketing tools.

**Independent test**: build and publish a page with every section, then compare it with the storefront.

- [~] T058 [US7] L2. V11 Builder, part 1 in `C/vendorDashboard/vendor/landing-page/`: section list, choose, add, remove, move by button and by dragging, preview with the storefront's own sections. They move from `C/website/s/storeSlug/` to `C/global/storeSections/` first. After T030. Design `vendor_dashboard_landing_page` · Notes 19
- [~] T059 [US7] L2. V11 Builder, part 2: forms for hero, banner, text and image, and newsletter, with the photo dialog (`data-model.md` `Section.cta_label`, `Section.cta_href`, `Section.image_side`). Same folder · Notes 19
- [~] T060 [US7] L2. V11 Builder, part 3: forms for featured products, all products, categories and FAQ, with the product dialog. Same folder · Notes 19
- [~] T061 [US7] L2. V11 Builder, part 4: draft saving, the six bar states, publish, leaving, suspended and waiting stores. Show "Landing page" in the navigation. Same folder · Notes 19
- [~] T062 [P] [US7] L2. V12 Store theme in `C/vendorDashboard/vendor/theme/` (`data-model.md` `Store.theme.primary_color`, `Store.theme.font`), linked from Store settings. Design `vendor_dashboard_store_theme` · Notes 19
- [~] T063 [P] [US7] L3. V13 Coupons in `C/vendorDashboard/vendor/coupons/`: five statuses, turn on and off, delete, "Last used". Show "Coupons" in the navigation. Design `vendor_dashboard_coupons` · Notes 20
- [~] T064 [US7] L2. V14 Coupon form in `C/vendorDashboard/vendor/coupons/couponId/` (`data-model.md` `Coupon.code`, `Coupon.type`, `Coupon.percent_bps`, `Coupon.amount_cents`, `Coupon.min_subtotal_cents`, `Coupon.starts_at`, `Coupon.expires_at`, `Coupon.usage_limit`). After T063. Design `vendor_dashboard_add_coupon` · Notes 20
- [~] T065 [US7] L2. V14 The example cart with two receipts in the same folder. The amounts come from a helper, marked `SWAP POINT`, and never from the component. After T064. Notes 20
- [~] T066 [P] [US7] L3. V15 Subscribers in `C/vendorDashboard/vendor/subscribers/` with the CSV file (`data-model.md` `Subscriber.email`, `Subscriber.subscribed_at`). Show it in the navigation. Design `vendor_dashboard_subscribers` · Notes 21

---

## Phase 10: User Story 8 - See the whole marketplace (P3)

**Goal**: featured products and the numbers.

**Independent test**: nominate as a seller, approve as an admin, compare the totals.

- [x] T067 [P] [US8] L3. V4, later part: the "Home page" column and "Nominate" in `C/vendorDashboard/vendor/products/` (`data-model.md` `Product.featured_status`). Notes 05
- [x] T068 [P] [US8] L3. V3, later part: "Your store in numbers" in `C/vendorDashboard/vendor/`. Notes 04
- [x] T069 [P] [US8] L2. D10 Featured products in `C/adminDashboard/admin/featured/` (`data-model.md` `Product.featured_status`), and no empty "Featured this week" on the home page. Design `admin_dashboard_featured_products` · Notes 14
- [x] T070 [P] [US8] L3. D11 Overview in `C/adminDashboard/admin/`. `/admin` opens it instead of Stores. Design `admin_dashboard_overview` · Notes 22

---

## Phase 11: Finish

- [~] T071 L0. Search `app/` for links to pages that don't exist and for later pages that are still hidden (SC-006), and remove addresses in `lib/global/routes.ts` that nothing uses
- [~] T072 L0. Read every `translations/ar/*.json` beside its English file for natural wording and one word per idea
- [~] T073 [P] L4. Search `app/components/` for physical `left` and `right` classes, hex colors and text outside the translation files, and fix them
- [ ] T074 Owner. Walk through the eight stories in `specs/001-remaining-screens/quickstart.md` at 360px and 1440px
- [x] T075 L0. Update the route table, and the moved paths, in `AGENTS.md` and `screens/SCREENS-STATUS.md`
- [ ] T076 L0. Hand `specs/001-remaining-screens/contracts/api-gaps.md` and emails E1 to E4 to `backend/specs/001-commercehub-platform/`, after the owner agrees
- [ ] T077 Owner. Decide about the first build, now that every screen in `screens/SCREENS-STATUS.md` is finished

---

## Dependencies

| Phase | Needs |
|---|---|
| Foundation | T001 and T002 |
| Stories 1, 2, 3 | Foundation. T026 also needs T016 |
| Story 4 | Foundation and T023 |
| Story 5 | T031 and T008 |
| Story 6 | T023. T055 also needs T021 |
| Story 7 | T030 and T031 |
| Story 8 | T035, T033 and T044 |
| Finish | All stories |

## Parallel examples

At most three agents at once.

- **Foundation, after T007**: T008, T010 and T012. Then T009, T011 and T013.
- **Website**: T016, T022 and T028 start the three stories together.
- **Vendor, after T032**: T034, T035 and T040. Then T033, T042 and T043.
- **Admin, after T045**: T047, T049 and T051. Then T046, T052 and T053.

## Implementation strategy

1. **First milestone**: T001 to T021. Stop, and let the owner try it.
2. **Website**: stories 2 and 3.
3. **First release**: stories 4 and 5. Ends with T053.
4. **After it**: stories 6, 7 and 8, in any order the owner likes.

If a kind of page passes review cleanly several times, its level can go down by one (`AGENTS.md`).
