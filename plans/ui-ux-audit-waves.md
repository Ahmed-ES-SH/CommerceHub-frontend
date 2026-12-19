# Plan: fix the UI/UX audit in waves

- **Source:** `audits/UI-UX/` (42 page files and `README.md`), written 2026-12-15 and 2026-12-16
- **Status:** started 2026-12-16 on the branch `fix/ui-ux-audit`. The owner's decisions are written into the table below.
- **Written:** 2026-12-16

## How it runs

| Role | Who | Does |
|---|---|---|
| Manager | Claude Code (this session) | Writes briefs, reviews diffs, runs the guard skills, reports. **Writes no code**: every fix goes back to the agent that made the change |
| Main agent | Opus 5.5 subagent, effort high | Every complex page and all shared code |
| Light agent | OpenCode, `opencode/deepseek-v4.1-flash-free` | The two jobs marked OpenCode below |

- **At most 2 agents per wave.** An OpenCode job counts as one of the two.
- **The next wave starts only after the current one passes review**, because later waves use what earlier ones build.
- **Two agents never edit the same file.** Each job below lists what it owns.
- **If OpenCode hits its free limit** (it did on 2026-12-14), I check its log in the first minute, stop it, tell you, and give the job to an Opus subagent.

## Decisions for you

Decided by the owner on 2026-12-16.

| # | Question | Decision |
|---|---|---|
| 1 | Commits | Work on a new branch, `fix/ui-ux-audit`, with one commit per wave after my review. No push and no PR until you ask |
| 2 | Is the new store photo required? | No. The forms ask for it clearly but don't block. This matches your decision on product photos. The backend must accept the new field later |
| 3 | Screenshots | You keep `npm run dev` running. Agents open and take screenshots of the **English pages (`/en`) only**, never `/ar`. This replaces the "`/en` and `/ar`" checks here and in `AGENTS.md`. Arabic must still be complete in the code: every text in both translation files, in natural Arabic, and the audit's Arabic fixes are still made. They are checked by `npm run check:translations` and by reading the code |
| 4 | New features the audit asks for | Left out. See "Left out" below |

## What I found when checking the audit against the code

The audit looked at the live site, not the code. These points change the briefs.

**The code already has these.** Agents check that they work and don't rebuild them.

| Audit says | In the code |
|---|---|
| Confirm steps missing or unverified: cancel and refund, suspend, payout, resolve alert, delete category, reject featured | Each has a dialog, such as `AdminOrderCancelDialog`, `AdminStoreReasonDialog` and `AdminPayoutDialog` |
| Edit coupon, Store theme and Store settings save by themselves | They don't. A save bar appears once something changes. "All changes saved" shown before that is what misleads, so the fix is the bar's wording and visibility |
| Previews in the builder, theme and subscribers pages are live | Their content is wrapped in `inert` |
| Payment result has no failed or pending state | It has ten states. Opening it without an order number must stay "Page not found" |
| Language switch drops the query | A normal click keeps it. The link address itself lacks it, so a new tab or an early click loses it |
| Side nav and store chips lack `aria-current` | Both set it |

**Causes found**

| Problem | Cause | Fixed in |
|---|---|---|
| Arabic dates show as `12/12/2026` | `LocalTime` uses `dateStyle: "medium"`. **The audit recommends that same setting, so its fix would change nothing.** Day, short month and year gives `12 ديسمبر 2026` | 1B |
| Arabic money shows as `$US 20.00` on the vendor Overview | Four components there call `formatMoney()` directly instead of using `<Money>` | 6A |
| Stores have no photo | `hero_image` already exists on every store, but the store rows and tiles don't use it. Only the upload field is missing | 1A, 2A, 2B |
| Payment result shows the buyer's name and address to anyone | `canSeeOrder` only decides where a button leads. It hides nothing | 4A |
| Opening a payment result can empty a bag | The bag is cleared the first time a browser sees an order number, without checking who owns the order | 4A |

`README.md` links to a `METHOD.md` that isn't in the folder. Nothing here depends on it.

## Waves

| Wave | Agent A | Agent B | Pages |
|---|---|---|---|
| 1 | Shared design and website parts | Shared dashboard parts | 0 |
| 2 | Home, All stores | Open your store, Store settings, Store theme | 5 |
| 3 | Search, Storefront | Product details, Cart | 4 |
| 4 | Checkout, Payment result | **OpenCode:** Forgot password, Set a new password, Verify email | 5 |
| 5 | My orders, Order details, Account settings | Sign in, Create account | 5 |
| 6 | Vendor Overview, Orders, Order details | **OpenCode:** Unsubscribe | 4 |
| 7 | Products, Add product, Edit product | Coupons, Add coupon, Edit coupon | 6 |
| 8 | Landing page builder | Balance, Subscribers | 3 |
| 9 | Admin Overview, Stores, Store details | Admin Orders, Order details, Payouts | 6 |
| 10 | Alerts, Categories | Featured products, Users | 4 |
| 11 | Final check: website, auth, shopper | Final check: vendor, admin | all 42 |

Each agent fixes **every finding** in its page files, including the Arabic and Mobile sections, except those listed under "Change or skip".

### Wave 1: shared parts

Everything later depends on this wave, so it gets the strictest review.

**1A. Shared design and website parts** · `/impeccable layout`, `/impeccable typeset`

- **Owns:** `DESIGN.md`, `app/globals.css`, `app/styles/`, `ProductCard`, `SectionHead`, `EmptyPanel`, `LanguageLinks`, `LanguageSwitcher`, the new `StorePhoto`
- **Section spacing:** 64px on desktop and 48px on phones, instead of 112px and 84px.
- **New utility `text-tool-title`** for dashboard titles: `clamp(1.6rem, 2.4vw, 2.2rem)`, with an Arabic size that looks equal.
- **Compact awning** for inner pages: less padding, 20px scallops, a one-line headline.
- **New `StorePhoto`:** the store's photo, then its logo, then the category icon on the store's tint. Never initials.
- **`ProductCard`:** an option to hide the store tag on single-store pages.
- **Language links:** the query is part of the link address.
- **`DESIGN.md`:** record the new spacing, the store photos and the tool title, because your rules R1 and R2 replace the old text.

**1B. Shared dashboard parts** · `/impeccable distill`, `/impeccable harden`

- **Owns:** `DashboardFrame`, `DashboardMobileMenu`, `DashboardNavList`, `DashboardNavRows`, `AccountMenu*`, `StatusBadge`, `ListPagination`, `LocalTime`, `PillButton`, `PillLink`, `form/SaveBar`, the two top bar action files, `common.json`, `status.json`, `adminFrame.json`, `vendorFrame.json`
- **Top bar:** a "Demo store" or "Demo admin" tag, with "Sign in" moved into the account menu. The small logo shows on phones.
- **Side nav:** stays in place on long pages. Store theme gets its own row. "Landing page" becomes "Store page" in English. The doubled label in the phone menu goes.
- **New shared parts:** `DashboardPageHeading` (uses `text-tool-title`), one list frame, a sortable column header, and one live search field with its icon on the correct side in Arabic.
- **`StatusBadge`:** a tone for "needs action", always with its icon and text.
- **`SaveBar`:** one row on phones, with clear saved and unsaved wording.
- **`LocalTime`:** the Arabic date fix.
- **Broken pills:** "Back to products" and "Copy link" show the icon on top of the text. Look in `PillLink` and `PillButton` first, since both share that style.

**Found in wave 1, for later waves**

- `cn()` drops `text-tool-title`, `text-headline` and `text-display` when a text color is in the same call. Use them in a plain `className`. A general fix costs 5.8 KB gzipped in the browser, so it was not made.
- `cn()` doesn't merge `pt-section` or `pb-section` with other padding classes. Never pass both.
- `ListSearchField` must sit outside anything keyed by the address, or it loses the focus on every search. `VendorProductsPanel` has such a key (7A).
- `SaveBar` must sit directly in the page column. Forms pass `state` ("unchanged", "unsaved", "saved") for the shared words.
- One-off spacing that should follow the new rhythm: `CreateStoreScreen` (2B); Forgot password, Set a new password and Verify email (4B); Create account (5B).
- "Landing page" must become "Store page" in `storeTheme.json` (2B) and `landingPage.json` (8A), to match the side nav.
- Left out: a search across the whole admin dashboard (admin shell S7). It's a new feature.

**Found in wave 2, for later waves**

- New shared parts: `CategoryChips`, `ClosedFrontGoods`, `StreetPlinths` and the `categoryName` helper (website); `StoreImageField`, `StorePhotoField` and `useImagePreview` (vendor). `StoreFrontPreview` takes an optional `photoUrl`, and without `openingSoon` its shutter is up.
- `SaveBar` uses `aria-disabled`, so the focus stays on the button while a form saves. Pass `state`, and `saveDisabled` while nothing changed (7A, 7B).
- 3A: `ErrorStreet` still shows category icons. `ClosedStreetFront` takes an optional `product` for a photo. `SearchFallback` is 20px too short on touch screens from 1080px.
- The store photo field works in the browser only. The backend must accept the photo (4 MB at most).
- Build notes 08 still say to suggest a Latin address for an Arabic name. The form now asks the seller for one instead.

**Found in wave 3, for later waves**

- New shared parts: `quotedTerm` (helper), `useIsBelowViewport` (hook), `ProductPrice` size `"page"`, and `showStoreTag={false}` on `ProductCard` for lists from one store.
- `getTranslations` is for server components only. In a `"use client"` file it sends every translation to the browser, so use `useTranslation`.
- `awning-compact` hangs 20px below its box. The first block under it needs `pt-12`.
- `MoreStores` is now used only by the Unsubscribe page, so it can move into that page's folder.
- The "added" message can cover the phone's "Add to bag" bar for about 3 seconds.
- Product galleries now show close-ups of the product's own photo. Photos marked "stand-in" in `productPhotos.ts` still need a person to replace them.

**Found in wave 4, for later waves**

- New shared parts: `AuthAccountChip`, `useCooldown`, `CartBagMark` (now in `website/shared`). `AuthCardTitle` is the page's h1. `AuthSteps` has a smaller heading, so the shopper side of Create account changed too (5B).
- The payment result sends order details only for the sample shopper's own orders, and shows them only when signed in. The sample session is in the browser, so the server can't check it until real sign-in exists.
- The sample paid orders of Paper & Pine, Byte Bazaar and Moss & Mortar belong to other customers. After a checkout there, the demo shopper sees only the status and order number.
- `startedOrders` remembers what a checkout bought. Only those items leave the bag.
- The site header and footer are hidden in print, so 5A's printable receipt can use that.

**Found in wave 5, for later waves**

- New shared parts: `ShopperTabs`, `OrderCount` and `BuyAgainButton` (`userDashboard/shared`), `useBuyAgain`, `myOrdersView` (filters and search kept in the address), and `signInReason` and `authLink` (helpers). `routes.register` takes an optional return path.
- The language choice in Account settings and the switch in the header stay one setting, as build notes 17 say. The audit's F1 asked for two, so it was not built.
- A demo account sees only a note in the Password panel. Build notes 17 still describe two disabled fields.
- Order cards are about 195px tall on desktop, not the audit's 160px, because all three statuses stay visible.
- `public/auth/auth-bg.png` (1.5 MB) is no longer used. Deleting it is the owner's choice.

**Found in wave 6, for later waves**

- New shared parts: `ListFilterSelect` and `useIsInViewport` (global), `VendorOrderTable` and `VendorOrderCards` (`vendorDashboard/shared`), and `needsDeliveryAction` and `vendorOrderAddress` (helpers). 9B can use `ListFilterSelect` for the admin order filters.
- `DashboardFrame` and `VendorStoreBanner` hide in print, so a page can add its own print view, as the packing slip does.
- Low-stock rows open the product page at its stock fields (`#stock`, added in 7A).
- `VendorOrderTable` hides the Items column below 1280px. With it, the Delivery column is cut off on tablets and small laptops. Check the admin tables at 830px and 1090px in wave 9.
- On phones, Order details shows the address and the history before the money card.
- A cancelled order no longer shows a platform fee: the sample data sets it to $0.00, so the sum did not add up.
- With `?mock=cancelled-refund-failed` the history still says "Payment refunded". The sample history does not change with the state.
- `website/shared/MoreStores` is deleted. Unsubscribe was its only user and has its own photo rows now.

**Found in wave 7, for later waves**

- `ListFilterPills` is the filter row with counts, for every dashboard list. `routes.vendor.products` and `routes.vendor.coupons` take `status`, `q`, `sort` and `page`.
- `DashboardPageHeading` takes `leading`, a small image beside the title. `ChoiceCards` takes `columns`. `StatusBadge` exports its tones.
- `useSaveShortcut` makes Ctrl+S or Cmd+S save a form. Only the product form uses it so far.
- `SaveBar` switches its second button off while `state` is "unchanged". A new, empty form that must be able to cancel passes only `status`.
- `SaveBar` must sit directly in its form. A wrapper of its own height stops it from sticking to the bottom.
- A list that keeps the seller's changes in the page must not have a key made of the address, or the search loses the focus at every letter.

**Found in wave 8, for later waves**

- `formatMoney` writes the true minus (U+2212) on every page, so no page adds its own sign to a negative amount.
- `routes.vendor.balance` takes `type`, `sort` and `page`; `routes.vendor.subscribers` takes `q` and `page`.
- `sr-only` text inside a pane that scrolls needs `relative` on that pane. Without it the hidden text is laid out against the page and makes the whole document taller.
- `useLandingPageHeight` keeps the builder's panes at the window's height, because the dashboard frame gives `main` only a minimum height.
- Backend: GET /vendor/page must send the published sections, not only their ids, or "Discard changes" can't put the draft back.
- English texts still say "landing page" instead of "store page" in `home.json` (line 59) and `coupons.json` (line 26).
- The email field in the store page preview (`global/storeSections`) is 46px tall. Checked only.

**Found in wave 9, for later waves**

- `AdminStoreTile` takes `store` (an `AdminStorePicture`: theme, hero photo, logo, category), `size` and `className`, and draws `StorePhoto`. The Users and Featured pages already pass it.
- `adminStorePictureBySlug` is for server code only: it reads the records that hold the owners' names and emails. Client code uses `adminStorePicture`, which only picks fields.
- `AdminOrderLink` (`adminDashboard/shared`) is the order-number link for every admin page. 10A can use it for the alerts.
- The Store filter on Orders is a `ListFilterSelect`, not the typed list of build notes 12. The recorded payouts use the same.
- Orders shows 20 orders a page. `routes.admin.stores` takes `sort`.
- Order details keeps Customer and Store under the items, and "What happened" over the full width.
- To give a text link a 44px touch area without making its row taller, use an `::after`, as in `AdminStoreSays`.
- Cancelling an order has no reason field: build notes 12 don't ask for one.

**Found in wave 10, for later waves**

- The API must send the open alerts with "needs action" first, then the newest. The sample data sorts them in `getAdminAlerts.ts` with `adminAlertNeedsAction`.
- The featured products need stock and category from the API, and the users need their number of orders.
- Users show 20 on a page, not the 25 of the audit. The "Who owns which store" block is gone: the store is a link on its owner's row.
- The number of products links to the shoppers' stores for a main category only. A category inside has no page to link to.
- A dialog that asks before it closes must close first and open again on "Keep editing" (`useAdminCategoryForm`), because Escape closes the native dialog before `DialogShell` hears of it.
- `AdminPayoutsBoard.tsx` fails `npm run lint` (`react-hooks/set-state-in-effect`). It is older than wave 10 and was left alone.

### Wave 2: store photos

**2A. Home, All stores** · `/impeccable layout`, `/frontend-design:frontend-design`

- **Owns:** `website/home`, `website/stores`, `website/shared`, and `home`, `directory` and `street.json`
- **Change or skip:**
  - Home F8: category chips lead to `/stores?category=`, which already works.
  - Stores F4: reuse the Arabic category names the search page already shows.
  - Stores F6: done in 1A. Stores F7: check only. Stores F8: skip, it's for more than 12 stores.

**2B. Open your store, Store settings, Store theme** · `/impeccable onboard`, `/impeccable clarify`

- **Owns:** `vendor/create-store`, `vendor/settings`, `vendor/theme`, their hooks and schemas, `StoreFrontPreview`, `StoreLogoField`, `VendorStore*`, `VendorTypefaceCards`, and their three translation files
- **Builds:** one store photo field, used by Open your store and Store settings.
- **Change or skip:**
  - Open your store F3: skip, see "Left out". F8: skip, you decided on 20 characters.
  - Settings F4 and Theme F1: keep the save bar and make its state clear.
  - Settings F8: skip. Theme F6: done in 1B. Theme F8: check only.

### Wave 3: finding and choosing products

**3A. Search, Storefront** · `/impeccable layout`, `/impeccable distill`

- **Owns:** `website/search`, `website/s/storeSlug` (its own files only), `global/storeSections`, the `Street*`, `StoreHeader` and `StoreUnavailable*` files, `storePages.ts`, and `search`, `storefront` and `street.json`
- **Change or skip:**
  - Storefront F1: change the default order and the sample pages. Sellers still order their own sections.
  - Storefront F10: translate only CommerceHub's own words.
  - Search F7: done in 1A. Search F9 and F10: check after 2A.

**3B. Product details, Cart** · `/impeccable layout`, `/impeccable adapt`

- **Owns:** `website/s/storeSlug/products`, `website/cart`, `MoreStores`, `QuantityStepper`, `CartBag`, `StoreBreadcrumb`, the sample product photos, and `product` and `cart.json`
- **Change or skip:**
  - Product F9: skip. Product F1 uses facts the product already has.
  - Cart F4: no guest checkout. Offer one "Sign in once for all bags" link.
  - Also fixes the wrong sample photos behind Edit product F7.

### Wave 4: paying, and account recovery

**4A. Checkout, Payment result** · `/impeccable harden`, `/impeccable layout`

Money and personal data are involved, so I review this diff line by line.

- **Owns:** `website/checkout`, `usePaymentResult`, `getPaymentResult`, `handledOrders`, and `checkout` and `paymentResult.json`
- **Change or skip:**
  - Checkout F1: a signed-out shopper sees the sign-in card before the form. No guest checkout.
  - Payment F4: no "Contact the store". Payment F5: check the states only. Payment F9: done in 1A.
  - Payment F7: clear a bag only for an order this shopper owns, and only the items bought.
  - Payment F8: anyone else sees the status and order number only.

**4B. Forgot password, Set a new password, Verify email** · OpenCode

- **Owns:** the three page folders, `auth/shared`, `useCodeInput`, `useResetPasswordForm`, and `auth` and `resetPassword.json`
- **Change or skip:**
  - Set a new password F1: done in 1A.
  - Verify email: the text must not say an email has to be confirmed before buying (`DECISIONS.md`).

### Wave 5: shopper pages and sign-in

**5A. My orders, Order details, Account settings** · `/impeccable distill`, `/impeccable layout`

- **Owns:** `userDashboard/`, `OrderTimeline`, the account and order hooks, and `myOrders` and `account.json`
- **Change or skip:**
  - Order details F2: the dialog exists, check it. F6: "Buy again" and a printable receipt, no messages.
  - Account F4: skip.
  - "Redirect before the page renders": skip. The sample session lives in the browser, so the server can't see it yet.

**5B. Sign in, Create account** · `/impeccable onboard`, `/frontend-design:frontend-design`

- **Owns:** `auth/login`, `auth/register`, their hooks, and `auth` and `register.json`
- **Change or skip:**
  - Sign in F1: replace the painted English signs with real store photos.
  - Sign in F9: say why the shopper was sent here, for orders, account and Open your store. F10: done in 1A.

### Wave 6: vendor daily work

**6A. Overview, Orders, Order details** · `/impeccable distill`, `/impeccable layout`

- **Owns:** the files directly in `vendorDashboard/vendor/`, `vendor/orders`, `VendorOrder*`, and `vendorOverview` and `vendorOrders.json`
- **Change or skip:**
  - Overview F1, F8, F9 and F12: shared parts done in 1B, use them. F7: no chart or range, only close the empty space.
  - Orders F2: search, sorting and numbered pages. Order details F5: packing slip and previous/next links, no tracking number.

**6B. Unsubscribe** · OpenCode

- **Owns:** `website/unsubscribe`, `unsubscribe.json`
- **Change or skip:** F3 done in 1A. F6 uses the option from 1A. F8 uses the photo rows from 2A.

### Wave 7: products and coupons

**7A. Products, Add product, Edit product** · `/impeccable layout`, `/impeccable harden`

- **Owns:** `vendor/products`, `VendorStock*`, `VendorProductThumb`, the product form hooks, and `vendorProducts`, `productForm` and `stockAdjust.json`
- **Change or skip:**
  - Products F5: numbered pages, no bulk actions.
  - Add product F1 and F8: shared parts done in 1B. F3: photos move up, but a photo stays optional.
  - Edit product F5: no new package. Reordering by drag already has a hook. F7: done in 3B.

**7B. Coupons, Add coupon, Edit coupon** · `/impeccable distill`, `/impeccable clarify`

- **Owns:** `vendor/coupons`, `VendorCoupon*`, the coupon hooks and helpers, and `coupons` and `couponForm.json`
- **Change or skip:**
  - Add coupon F7: the help text names the seller's browser time zone, as you decided.
  - Edit coupon F1: keep the save bar and make its state clear. F4: only "Turn off" in the header.

### Wave 8: page builder, balance and subscribers

**8A. Landing page builder** · `/impeccable layout`, `/impeccable adapt`

This is the largest single page: 45 components and about 850px of empty space to remove.

- **Owns:** `vendor/landing-page`, its hooks, `landingPage.json`
- **Change or skip:** F6: check only. F7 (hide a section): skip.

**8B. Balance, Subscribers** · `/impeccable distill`

- **Owns:** `vendor/balance`, `vendor/subscribers`, `useSubscribersExport`, and `vendorBalance` and `subscribers.json`
- **Change or skip:**
  - Balance F4: sorting, counts and numbered pages only.
  - Subscribers F4: skip. F5: search and numbered pages only. F7: check only.

### Wave 9: admin stores and orders

**9A. Overview, Stores, Store details** · `/impeccable layout`, `/impeccable distill`

- **Owns:** the files directly in `adminDashboard/admin/`, `admin/stores`, `AdminStoreTile`, and `adminOverview` and `adminStores.json`
- **Change or skip:**
  - `AdminStoreTile` switches to `StorePhoto` with the same props, so 9B gets it without edits.
  - Overview F5: skip, you decided sales volume covers all time.
  - Stores F4: sorting and links only. Store details F3: the dialog exists, move the button away from "View store". F5: links only.

**9B. Orders, Order details, Payouts** · `/impeccable harden`, `/impeccable layout`

Money actions are involved, so I review this diff line by line.

- **Owns:** `admin/orders`, `admin/payouts`, `AdminOrder*`, and `adminOrders`, `adminOrderDetails` and `payouts.json`
- **Change or skip:**
  - Orders F2: search, sorting and numbered pages.
  - Order details F5: no partial refunds and no tracking. Add "Copy order number". F8: check only.
  - Payouts F2 and F4: the dialog exists, check the amount limits and wording. F5 and F6: skip.

### Wave 10: rest of admin

**10A. Alerts, Categories** · `/impeccable distill`, `/impeccable clarify`

- **Owns:** `admin/alerts`, `admin/categories`, `AdminAlert*`, and `alerts` and `categories.json`
- **Change or skip:**
  - Alerts F4: the dialog exists. Check its wording, no undo or reopen.
  - Categories F5: search and count links only. F7: check only.

**10B. Featured products, Users** · `/impeccable layout`, `/impeccable distill`

- **Owns:** `admin/featured`, `admin/users`, and `featured` and `users.json`
- **Change or skip:**
  - Featured F2: stock, category and "already featured", no ratings or sales. F3: skip. F4: check only.
  - Users F3: skip, you decided the list is read-only. F5: no "Last active".

### Wave 11: final check

- **11A** covers website, auth and shopper pages. **11B** covers vendor and admin pages.
- Each runs `/impeccable critique` on its pages, compares the scores with the audit, then runs `/impeccable polish` on what is left.
- I give you a table of old and new scores and anything still open.

## Left out

**Against your written rules or decisions:** guest checkout, messages to a store, partial refunds, ratings, 32-character store names, product photos as a requirement, changes to users, date ranges for sales volume.

**New features that need the backend or your decision:**

- Bulk actions, CSV export of orders and balances, date ranges, page size choice
- Revenue charts, sales per store, "Last active"
- Tracking numbers, correcting or voiding a payout, reopening an alert
- Saved addresses, email preferences, deleting an account
- Removing a subscriber, hiding a page section, reordering featured products and categories
- Product specifications, Arabic versions of seller text, a category field in Open your store

Tell me if you want any of these. I'd plan them separately.

## What every brief contains

1. The page audit files to read in full, the files the agent owns, and the files it must not touch.
2. The "Change or skip" list above.
3. **Check each finding in the code first.** If it's already handled, report that and move on.
4. **Skills, for Opus agents:** call `/impeccable` with the named command and the page, for example `/impeccable layout vendor orders page`. Use `/frontend-design:frontend-design` where a part is redrawn, not only tightened. Act on the findings of the impeccable hook, which is already on.
5. OpenCode can't use these skills, so its brief carries the exact classes and values.
6. The project rules:
   - Read the Next.js guide in `node_modules/next/dist/docs/` before writing code.
   - Follow `DESIGN.md` and keep every file at 300 lines or fewer.
   - Put every string in both languages, and use logical properties only.
   - Use no hard-coded colors. Report a missing token and don't add one.
7. Text for a page goes in that page's own translation file. After wave 1, `common.json` and `status.json` are closed. If an agent needs a change there, it reports it to me.
8. No build, no new packages, no commits.
9. The agent runs `npm run lint`, `npm run check:lines`, `npm run check:translations` and `npx tsc --noEmit`, and reports only a pass or the first errors.
10. The report: one line per finding ID, with fixed, already fine, or skipped and why.

## Review after every wave

1. I check that only owned files changed.
2. I read the diff and compare it with each finding ID.
3. I run `clean-code-guard` on the code and `test-guard` on any tests.
4. Problems go back to the same agent. After two failed reviews, an OpenCode job moves to an Opus subagent. If an Opus job fails twice, I stop and ask you.
5. You get a short report with the `/en` pages to open.
6. I update the progress table.

## Progress

| Wave | A | B | Reviewed |
|---|---|---|---|
| 1 | Done | Done | 2026-12-16, passed. Admin shell S7 left out |
| 2 | Done | Done | Committed as `029b621` |
| 3 | Done | Done | 2026-12-16, passed. Built by OpenCode |
| 4 | Done | Done | 2026-12-16, passed. Started by OpenCode (free limit reached), finished by Claude Code on the owner's order |
| 5 | Done | Done | 2026-12-16, passed. Built by OpenCode, 5A after two rounds of notes and 5B after one |
| 6 | Done | Done | 2026-12-16, passed. Built by OpenCode, 6A after four rounds of notes and 6B after one |
| 7 | Done | Done | 2026-12-17, passed. Built by OpenCode, 7A after two rounds of notes and 7B after three, plus one shared code cleanup |
| 8 | Done | Done | 2026-12-17, passed. Built by OpenCode, 8A and 8B after two rounds of notes each. Not tried in the browser: dragging a section and the leave dialog |
| 9 | Done | Done | 2026-12-17, passed. Built by OpenCode (free limit reached once, same sessions resumed), 9A after two rounds of notes and 9B after three. Not tried in the browser: confirming a suspension or a rejection, and reactivating a store |
| 10 | Done | Done | 2026-12-19, passed. Code reviewed by Claude Code, pages checked by the owner. Started by OpenCode (free limit reached), finished by Claude Code on the owner's order |
| 11 | Done | Done | 2026-12-19, closed by the owner without running the final check, to save time and tokens. No new scores were taken |
