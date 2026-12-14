# Feature Specification: The Remaining Screens

**Feature Branch**: `001-remaining-screens` (name only, no branch was created)

**Created**: 2026-12-13

**Status**: Draft

**Input**: User description: "Build a plan to implement the unfinished screens"

## Scope

Seven of CommerceHub's pages are built. The waitlist in `screens/SCREENS-STATUS.md` has 42 items:

| | Items | In this feature |
|---|---|---|
| First release: buying journey and website | 10 | Yes |
| First release: vendor dashboard | 9 | Yes |
| First release: admin dashboard | 8 | Yes |
| After the first release | 11 | Yes, last |
| Emails | 4 | **No.** The backend sends them, so they belong to its plan |

That leaves **38 screens**, plus the four open fixes in finished pages.

This feature delivers the **interface**: every screen, state, dialog and message, in English and
Arabic, running on sample data. Connecting it to real accounts, carts, payments and orders is separate
work.

The exact texts, states and layouts are already agreed in `screens/docs/`. This document says what must
be true when the work is done and points to them instead of repeating them.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Buy from a store (Priority: P1)

A shopper opens a product, chooses its options, adds it to that store's bag, reviews the cart, fills in
an address and sees whether the payment went through.

**Screens**: W1 Product page, C1 Cart, C2 Checkout, C3 Payment result

**Why this priority**: it is what the marketplace is for. Product, cart and checkout links on the built
pages lead nowhere today.

**Independent Test**: start at a built storefront, buy one product from each of two stores, and pay for
one bag while the other stays in the cart.

**Acceptance Scenarios**:

1. **Given** a product with options, **When** the shopper picks a combination that is sold out, **Then** the page names that combination, says it is sold out, and the add button is off.
2. **Given** items from two stores, **When** the shopper opens the cart, **Then** each store has its own bag, subtotal and checkout button, and there is no combined checkout.
3. **Given** a cart line with more pieces than are left, **When** the cart opens, **Then** the quantity is lowered and a message beside that line says what changed.
4. **Given** a coupon that takes the items below $300.00, **When** it is applied, **Then** the summary shows the discount, the returned $15.00 shipping and the reason for it.
5. **Given** an address without a city, **When** the shopper continues, **Then** the form stays, the city field shows its message, and everything typed is kept.
6. **Given** a payment that isn't confirmed yet, **When** the shopper returns, **Then** the page says it is confirming and asks them not to pay again.

---

### User Story 2 - Get an account and never hit a dead end (Priority: P1)

A visitor can register, set a new password and reach their account from the header. Wrong addresses,
closed stores and failures lead to a helpful page.

**Screens**: Register, A1 Set a new password, W5 Account menu, W4 Page not found and general error,
W3 Store unavailable

**Why this priority**: checkout needs an account, and unknown addresses have no page of their own today.

**Independent Test**: register as a shopper and as a seller, open a wrong address, a wrong product and a
suspended store, and use the account menu by keyboard only.

**Acceptance Scenarios**:

1. **Given** a visitor who chose "Vendor", **When** they register, **Then** their store name, color and typeface are filled in on Create store.
2. **Given** a reset link that expired, **When** it is opened or used, **Then** the page says so and offers a new link.
3. **Given** any unknown address in either language, **When** it is opened, **Then** Page not found appears in that language with the header and footer.
4. **Given** a suspended store, **When** its front or one of its products is opened, **Then** Store unavailable appears without a reason.
5. **Given** the header doesn't know yet who is signed in, **When** a page opens, **Then** the space stays empty and "Sign in" is not shown first and then replaced.
6. **Given** a phone, **When** a signed-out visitor looks at the header, **Then** they can reach sign in and register.

---

### User Story 3 - A complete storefront (Priority: P1)

A seller's page can show categories, a banner, text with a photo, and questions and answers.

**Screens**: W2 Storefront's four new sections

**Why this priority**: the storefront is built, but half of its agreed sections are missing.

**Independent Test**: open Copper Kettle with all eight section types, then Salt Lane Tea and Moss &
Mortar, whose pale colors need dark text.

**Acceptance Scenarios**:

1. **Given** a category tile, **When** it is pressed, **Then** the product list is filtered, focus moves to its heading, and the address can be shared.
2. **Given** a section whose content breaks its rules, **When** the page opens, **Then** only that section is skipped.
3. **Given** a photo at the start, **When** the page is read in Arabic, **Then** the photo is on the right.

---

### User Story 4 - Open and run a store (Priority: P2)

A seller creates a store, adds products, keeps stock correct, prepares orders, follows their money and
changes their store's details.

**Screens**: V1 Frame, V3 Overview, V2 Create store, V4 Products, V5 Add or edit product, V6 Adjust
stock, V7 Orders, V8 Order details, V9 Balance, V10 Store settings

**Why this priority**: shoppers need something to buy. It comes after the buying journey because sample
stores already exist.

**Independent Test**: create a store, see its "waiting for review" banner, then as Copper Kettle add a
product with two options, adjust its stock, and move an order to delivered.

**Acceptance Scenarios**:

1. **Given** a store that is waiting, rejected or suspended, **When** any vendor page opens, **Then** its banner is at the top with the agreed text.
2. **Given** a suspended store, **When** the seller opens any page, **Then** everything is read-only except delivery updates.
3. **Given** a product with several options, **When** a value is added or removed, **Then** the list of combinations follows, and a saved option is archived and not deleted.
4. **Given** stock that is reserved for an unpaid order, **When** the seller removes more than is available, **Then** the form refuses and says how many can be removed.
5. **Given** a paid order, **When** the seller moves delivery forward, **Then** the page asks first, because it can't be undone.
6. **Given** a negative balance, **When** Balance opens, **Then** it says what is owed and which refunds caused it.

---

### User Story 5 - Keep the marketplace running (Priority: P2)

An admin handles payment alerts, reviews stores, looks up orders and people, records payouts and manages
categories. A demo admin can explore all of it without changing anything.

**Screens**: D1 Frame and demo mode, D7 Alerts, D2 Stores, D3 Store details, D5 Orders, D6 Order
details, D8 Payouts, D9 Users, D4 Categories

**Why this priority**: no store opens without a review. It reuses the frame, badges and lists of story 4.

**Independent Test**: approve one store, reject another with a reason, record a payout and resolve an
alert. Repeat as the demo admin and confirm that nothing changes.

**Acceptance Scenarios**:

1. **Given** a waiting store, **When** the admin rejects it without a reason, **Then** the dialog asks for one.
2. **Given** a store the seller changed while the admin was reading, **When** the admin approves it, **Then** the page reloads the store and asks them to read it again.
3. **Given** a payout above the available balance, **When** the admin enters it, **Then** the form says how much is available.
4. **Given** the demo admin, **When** they finish any action, **Then** the dialog closes, nothing changes and a message says it isn't allowed in the demo.
5. **Given** the demo admin, **When** they see a real person, **Then** the name and email are hidden.

---

### User Story 6 - Follow an order after buying (Priority: P3)

A shopper sees all their orders, opens one, cancels it while that is possible, changes their account and
can unsubscribe from a newsletter without signing in.

**Screens**: C4 My orders, C5 Order details, C6 Account settings, W6 Unsubscribe

**Why this priority**: planned after the first release.

**Independent Test**: open an order in each of the eleven states and compare the texts with build notes 18.

**Acceptance Scenarios**:

1. **Given** a paid order that isn't started, **When** the shopper cancels it, **Then** the page says the full amount is on its way back.
2. **Given** an order the store has started, **When** the shopper opens it, **Then** there is no cancel button and the page says why.
3. **Given** an unsubscribe link, **When** it is opened, **Then** nothing changes until the button is pressed, and the page never shows whether the address was on the list.

---

### User Story 7 - Grow a store (Priority: P3)

A seller builds their landing page, changes color and typeface, runs coupons and exports subscribers.

**Screens**: V11 Landing page builder, V12 Store theme, V13 Coupons, V14 Add or edit coupon,
V15 Subscribers

**Why this priority**: planned after the first release. The builder edits the sections of story 3.

**Independent Test**: build a page with every section type, publish it, and compare it with the storefront.

**Acceptance Scenarios**:

1. **Given** a section with an error, **When** the seller wants to publish, **Then** the button is off and the bar names the section and the problem.
2. **Given** only a keyboard, **When** the seller moves a section, **Then** focus stays on the same button and the new position is announced.
3. **Given** a used coupon, **When** it is edited, **Then** the code and type are locked.

---

### User Story 8 - See the whole marketplace (Priority: P3)

An admin chooses what the home page features and sees sales, commission and open work at a glance. A
seller nominates products and sees their store in numbers.

**Screens**: D10 Featured products, D11 Admin overview, and the later parts of V3 and V4

**Why this priority**: planned after the first release.

**Independent Test**: nominate a product as a seller, approve it as an admin, and check the numbers on
both overviews against the sample data.

**Acceptance Scenarios**:

1. **Given** a nominated product, **When** it is approved, **Then** it moves to "Featured now" and the next nomination takes its place.
2. **Given** one part of the overview that didn't load, **When** the page opens, **Then** only that part shows an error.

### Edge Cases

- **A signed-out visitor opens a page that needs an account:** sign in, then back to the same page.
- **A page or record belongs to someone else:** Page not found, exactly as for a wrong address.
- **Data fails to load:** an error with "Try again", never an empty list or $0.00.
- **Someone else changed the record meanwhile:** a message, then the current version.
- **Leaving a form with changes:** the page asks first.
- **Very long or other-script names:** one line with "…" or a clean wrap. Arabic names inside English pages, and the reverse, stay readable.
- **Pages planned for later aren't built yet:** links to them are hidden, not broken.

## Requirements *(mandatory)*

### Functional Requirements

**All screens**

- **FR-001**: Each of the 38 screens MUST exist with every state, dialog and message in its build notes.
- **FR-002**: Every screen MUST be complete in English and Arabic, and Arabic MUST be mirrored.
- **FR-003**: Every screen MUST work from 360px to 1440px without scrolling sideways.
- **FR-004**: Every status and error MUST have an icon or text beside its color.
- **FR-005**: Loading, empty and failed MUST be three different states.
- **FR-006**: Every state MUST be reachable for review without changing code.
- **FR-007**: Links to pages that aren't built MUST be hidden until they are.
- **FR-008**: All amounts MUST be shown as given and never worked out by a screen. Prices before checkout say "excl. tax".
- **FR-009**: Order, payment and delivery MUST use one badge style everywhere, as three badges.

**Buying and accounts**

- **FR-010**: Shoppers MUST be able to choose options, see live stock and add up to 10 of one item.
- **FR-011**: The cart MUST keep one bag per store and name every change beside its item.
- **FR-012**: Checkout MUST handle one store, with address, coupon, summary and the six agreed problems.
- **FR-013**: The payment result MUST cover confirmed and the six other agreed outcomes.
- **FR-014**: Visitors MUST be able to register as a shopper or a seller.
- **FR-015**: The header MUST show the menu for the person's role, and a way to sign in on phones.
- **FR-016**: Unknown addresses, missing stores, missing products, closed stores and failures MUST each show their agreed page.
- **FR-017**: A storefront MUST show the eight section types in the seller's order.

**Vendor dashboard**

- **FR-018**: Every vendor page MUST show the store's status when it isn't active.
- **FR-019**: Sellers MUST be able to create a store, and fix and resend a rejected one.
- **FR-020**: Sellers MUST be able to add, edit, archive and delete products within the agreed limits.
- **FR-021**: Stock of a saved option MUST change only through Adjust stock.
- **FR-022**: Sellers MUST be able to filter orders, read every change to an order and move delivery forward.
- **FR-023**: Balance MUST explain each amount, and when money on hold becomes available.
- **FR-024**: Sellers MUST be able to change their store's details. The web address is locked.

**Admin dashboard**

- **FR-025**: Admins MUST be able to approve, reject, suspend and reactivate a store. Rejecting and suspending need a reason.
- **FR-026**: Admins MUST be able to find and resolve alerts. Resolving never suggests that money was sent.
- **FR-027**: Admins MUST be able to record a payout up to the available balance, after a question.
- **FR-028**: Admins MUST be able to manage two levels of categories, with both names.
- **FR-029**: Orders and users MUST be read-only for admins, except for the agreed cancel action.
- **FR-030**: In demo mode, every action MUST work up to its last step and change nothing.

**After the first release**

- **FR-031**: Shoppers MUST be able to follow and cancel orders by the rules in build notes 18.
- **FR-032**: People MUST be able to change their details, password and language.
- **FR-033**: Unsubscribing MUST need no sign-in and MUST NOT show who is on a list.
- **FR-034**: Sellers MUST be able to build, preview and publish a landing page of up to 20 sections.
- **FR-035**: Sellers MUST be able to run coupons and see what one does to an example cart.
- **FR-036**: Sellers MUST be able to see and export current subscribers.
- **FR-037**: Admins MUST be able to choose featured products and see marketplace totals.

**Fixes in finished pages**

- **FR-038**: The four open fixes in `SCREENS-STATUS.md` MUST be done: Verify email texts, the plain text section, store text contrast and the footer link.

### Key Entities

- **Store**: name, web address, description, look, and a status: waiting for review, active, rejected or suspended.
- **Product and option**: what a store sells. Each option has its price, stock, reserved and available pieces.
- **Bag**: one store's items in a shopper's cart.
- **Order**: what was bought, its amounts and address, three statuses and a history of changes.
- **Balance entry and payout**: a seller's share of a sale, a refund, or money paid out.
- **Alert**: a payment problem that needs an admin.
- **Coupon**: a store's discount code with its rules and uses.
- **Landing page section**: one block of a storefront, as a draft and as published.
- **Category**: two levels, each with an English and an Arabic name.
- **Subscriber**: an email address that agreed to a store's newsletter.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 38 screens are in the Finished table, and each was looked at by the owner in both languages.
- **SC-002**: 100% of the states in the build notes can be opened for review.
- **SC-003**: From a storefront, a shopper reaches the payment step in under 3 minutes.
- **SC-004**: No text in one language appears on a page in the other, except names and text typed by people.
- **SC-005**: Every task in the eight stories can be done with a keyboard only.
- **SC-006**: No link on a finished page leads to a page that doesn't exist.
- **SC-007**: No screen scrolls sideways at 360px.
- **SC-008**: At most one page in five needs a second review round.

## Assumptions

- The routes marked * in `SCREENS-STATUS.md` are accepted as suggested.
- The build notes and `DECISIONS.md` are final. A question they don't answer goes to the owner.
- Register has a design but no build notes. Its states follow the built Sign in page. Its line about saving favorites is left out, because wishlists are out of scope.
- Until real accounts are connected, the dashboards show sample data to anyone who opens them. They hold no real data, and they must not until the access checks exist.
- No automated tests are part of this feature. None were asked for.
- Emails E1 to E4 are handed to the backend plan with their designs and build notes 23 and 24.
