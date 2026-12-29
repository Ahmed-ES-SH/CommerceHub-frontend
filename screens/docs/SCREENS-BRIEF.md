# CommerceHub: screens to design

A brief for the UI/UX designer. Prepared 2026-12-12 from the product requirements (PRD draft v3) and the project spec.

## 1. The product in short

CommerceHub is a marketplace of many small independent stores. A shopper has one account and can buy from any store, but **each store has its own cart, checkout and order**. Sellers open one store each and run it from a dashboard. A platform admin approves stores, handles payment problems and records payouts to sellers.

It is a portfolio project: payments run in Stripe test mode, and visitors can try every role through demo accounts.

| Who | What they need from the design |
|---|---|
| **Shopper** | See which store sells each product, trust the price, and pay one store at a time |
| **Vendor** (seller) | Get approved, manage products and orders, and see what they have earned |
| **Admin** | Work through queues: stores to review, payment alerts, payouts |
| **Reviewer** (recruiter or engineer) | Try all three roles in a few minutes without breaking anything |

## 2. What exists and what is needed

**Already designed. Use these as the visual reference; no new work needed.**

| Screen | Status |
|---|---|
| Home, Search results, Store directory, Storefront | Built |
| Sign in, Forgot password, Verify email | Built |
| Register (shopper or vendor) | Designed, not built yet |

**To design:**

| ID | Screen | Priority |
|---|---|---|
| **Website** | | |
| W1 | Product page | P0 |
| W2 | Storefront: four more sections | P0 |
| W3 | Store unavailable | P0 |
| W4 | Page not found and general error | P0 |
| W5 | Header when signed in (account menu) | P0 |
| W6 | Newsletter unsubscribe | P1 |
| **Auth** | | |
| A1 | Set a new password | P0, see question 1 |
| **Shopper** | | |
| C1 | Cart | P0 |
| C2 | Checkout | P0 |
| C3 | Payment result | P0 |
| C4 | My orders | P1 |
| C5 | Order details | P1 |
| C6 | Account settings | P1, see question 1 |
| **Vendor dashboard** | | |
| V1 | Dashboard frame and store status banners | P0 |
| V2 | Create store, and edit and resubmit | P0 |
| V3 | Overview | P0 (stats P1) |
| V4 | Products list | P0 |
| V5 | Add or edit product | P0 |
| V6 | Adjust stock | P0 |
| V7 | Orders list | P0 |
| V8 | Order details | P0 |
| V9 | Balance | P0 |
| V10 | Store settings | P0 |
| V11 | Landing page builder | P1 |
| V12 | Store theme | P1 |
| V13 | Coupons list | P1 |
| V14 | Add or edit coupon | P1 |
| V15 | Newsletter subscribers | P1 |
| **Admin dashboard** | | |
| D1 | Dashboard frame and demo mode | P0 |
| D2 | Stores and review queue | P0 |
| D3 | Store details and review | P0 |
| D4 | Categories | P0 |
| D5 | Orders list | P0 |
| D6 | Order details | P0 |
| D7 | Alerts inbox | P0 |
| D8 | Payouts | P0 |
| D9 | Users list | P0, see question 4 |
| D10 | Featured products | P1 |
| D11 | Overview and platform stats | P1 |
| **Emails** | | |
| E1 | Order confirmation | P1 |
| E2 | Order cancelled or refunded | P1 |
| E3 | Store approved | P1 |
| E4 | Store rejected | P1 |

**P0** must ship. **P1** comes next. P2 ideas are in section 10 and need no design now.

**Suggested order:**

1. W1, C1, C2, C3 (the buying journey)
2. V1 and D1 (the two dashboard frames, which every dashboard screen depends on)
3. The other P0 vendor screens
4. The other P0 admin screens
5. W2 to W5 and A1
6. P1 screens and emails

## 3. Rules for every screen

**What to design:** one normal web page per screen, in English, 1440 px wide. Do not design separate mobile, tablet, Arabic or state versions. The Arabic, size and state rules below tell the developer how each page must behave, and they help you avoid layouts that can't adapt.

### Visual style

Follow `DESIGN.md` ("The High Street") and the reference page `design-drafts/home-draft-6-high-street.html`. The points that matter most:

- **Two layers.** Platform parts use cobalt, marigold, dark ink and the light pavement background. A store's own color and typeface appear only on things the store owns.
- **Dashboards use the platform layer only.** Store colors appear there only inside previews of what shoppers will see.
- **One marigold button per region.** Every other action is an outlined pill button.
- **The cart is shown as bags**, one per store.
- No shadows on panels, no all-caps labels, no arrows on buttons. Light theme only.
- If a screen needs a color or component that `DESIGN.md` doesn't have, propose it separately so we can add it to the system.

### Full, not empty

- Every page must look rich and finished, with no large blank areas.
- **Shopper pages:** open with the striped blue awning, place content in shop windows with the store's color and tint, and use large product photos.
- **Dashboards:** use white panels, one or two solid dark panels, big numbers and product photos. A small shopfront preview may show the store's color.
- Use realistic photos everywhere, never grey placeholders. Columns side by side end at the same height.
- Fill space with useful content from the product, such as more items from the same store. Don't invent reviews, statistics or delivery promises.

### Arabic and English (handled in the code)

- Every screen ships in both languages. Arabic is right-to-left, with the layout mirrored.
- Logos, product images, prices and numbers do not mirror.
- Arabic uses its own fonts (Lalezar for headings, Readex Pro for text), taller lines and no letter-spacing.
- Use Western digits (0–9) and US dollars in both languages.
- Store and product text has one version, in the language the seller wrote. Design for mixed cases, such as an Arabic store name on an English page.
- `DESIGN.md` lists the agreed Arabic terms. Mark any other Arabic text as a placeholder if it has not been checked by an Arabic writer.

### Sizes and accessibility (small sizes are handled in the code)

- The layout must work from 360 px wide up to desktop. Layout changes happen at 1080, 820 and 560 px.
- Tables need a small-screen version, such as stacked rows.
- Text contrast is at least 4.5:1, focus is clearly visible, and touch targets are at least 44 px.
- Never show a status by color alone.

### States (handled in the code)

Each screen lists its special states, so the developer can build them in the page's style. These also apply to most screens:

- **Loading** and **empty** (say what will appear here and offer the next step)
- **Could not load**, with a retry
- **Form errors**, next to the field
- **Saving** and **saved**
- **Confirmation dialog** for actions that are hard to undo

Every blocked action must explain why it is blocked.

### Money

- Prices before checkout always say "excl. tax".
- Tax is 14%. Shipping is $15 per order, free when the subtotal after discount is $300 or more.
- The platform keeps 5% of the subtotal after discount.

### Order statuses

An order has three separate statuses. Design one badge style that works for all of them, and don't merge them into one.

| Status | Values |
|---|---|
| **Order** | Waiting for payment, Confirmed, Expired, Cancelled |
| **Payment** | Unpaid, Paid, Failed, Refund in progress, Refunded, Refund failed |
| **Delivery** | Not started, Processing, Shipped, Delivered |

"Expired" means the order ended without an accepted payment. If a payment arrives late, the order stays expired and the money is refunded automatically, so "Expired" and "Refunded" can appear together.

## 4. Website screens

### W1. Product page (P0)

**Purpose:** decide on a product and add it to that store's bag.

**Show**
- The store's identity as the page header, with a link back to the store
- Image gallery (several images, or none)
- Product name, description and category
- Price, "excl. tax", and the old price when the product is on sale
- Option pickers, such as color and size. Options differ by product, and a simple product has none
- Quantity, from 1 to 10
- Stock availability, which loads a moment after the page

**Actions:** choose options, change quantity, add to cart.

**Special states:** checking stock, low stock, out of stock, one option combination unavailable, added to cart.

### W2. Storefront: four more sections (P0)

The storefront already has hero, featured products, product grid, text and newsletter sections. Design the missing ones so they work in any store's color and typeface:

- **Categories grid:** links to the store's product categories (see question 2)
- **Banner:** a short promotional message
- **Text and image:** side by side, stacked on mobile
- **FAQ:** questions that open and close

Design them in one store's theme. The other stores' colors are applied in the code.

### W3. Store unavailable (P0)

Shown instead of a storefront or product page when the store is suspended. Explain it plainly without blaming anyone, and offer a way back to other stores.

### W4. Page not found and general error (P0)

Two simple pages: one for a wrong address and one for an unexpected error, with "Try again". Both link back to the home page.

### W5. Header when signed in (P0)

The current header only covers signed-out visitors. Design the account menu:

- **Everyone:** My orders, Account settings, Sign out
- **No store yet:** Open a store
- **Store owner:** Vendor dashboard
- **Admin:** Admin dashboard

One person can have all three roles. The language switcher and cart stay visible at every size.

### W6. Newsletter unsubscribe (P1)

Opened from a link in an email, with no sign-in needed.

**States:** confirm unsubscribe (names the store), unsubscribed, invalid link.

## 5. Auth screen

### A1. Set a new password (P0)

Opened from the password reset email. It completes the forgot password flow and reuses that page's layout.

**Show:** new password with a show/hide control and the password rule (at least 8 characters).

**States:** form, password changed (link to sign in), link expired or already used (request a new one).

## 6. Shopper screens

### C1. Cart (P0)

**Purpose:** review items and choose which store to check out.

**Show**
- One bag per store, each with its own items, subtotal ("excl. tax and shipping") and "Check out" button
- For each item: image, name, chosen options, unit price, quantity (max 10), remove
- A clear message that each store is paid separately

There is **no total across all stores** and no "check out everything" button.

**Special states**
- Empty cart
- Guest: checking out leads to sign in first
- A store is unavailable: its bag stays visible, but checkout is off, with the reason
- An item is out of stock, or its quantity was reduced
- After sign in, a notice listing what changed when the guest cart was merged: which quantities were reduced and which items were removed

### C2. Checkout (P0)

**Purpose:** enter an address and pay **one** store.

**Show**
- Which store is being paid, and that other bags stay in the cart
- Shipping address: recipient name, address line 1, city, postal code and country are required. Address line 2, state and phone are extra fields
- Coupon code with apply and remove (P1)
- Order summary in this order: subtotal, discount, shipping, tax (14%), total
- A button that continues to Stripe, the external payment page

Card details are entered on Stripe, so **do not design card fields**.

**Example to use in the design**, a coupon that removes free shipping:

| Line | Amount |
|---|---|
| Subtotal | $320.00 |
| Coupon 10% | −$32.00 |
| Shipping | $15.00 |
| Tax (14% of $288.00) | $40.32 |
| **Total** | **$343.32** |

Explain next to the shipping line that the discount took the order below the $300 needed for free shipping.

**Special states**
- The cart merge notice from C1, because guests arrive here straight after sign in
- Coupon errors: not valid, expired, minimum not reached, already used, usage limit reached
- Not enough stock
- Store became unavailable
- Payment service unavailable: nothing was charged, try again
- Sending to Stripe

### C3. Payment result (P0)

Shoppers land here after Stripe. The order is confirmed only when the payment is verified, so this page waits first.

**States**
1. **Confirming payment:** a short wait, with a calm message if it takes longer
2. **Confirmed:** order number (such as CH-000123), store, items, total, and a reminder of other bags still in the cart
3. **Not paid:** the shopper came back without paying. Offer "Continue payment" and "Cancel this order". The payment link lasts 30 minutes
4. **Expired:** nothing was charged, and the cart is still there to try again
5. **Already paid:** the shopper tried to cancel, but the payment had gone through, so the order is confirmed
6. **Being refunded:** the payment could not be accepted, for example because it arrived too late. The full amount is returned automatically

### C4. My orders (P1)

All of the shopper's orders across stores, newest first, with pages.

**Show per order:** order number, date, store name, total, and the order, payment and delivery statuses.

**Special state:** no orders yet.

### C5. Order details (P1)

**Show**
- Order number, date, store, and the three statuses
- A timeline of what happened and when
- Items as they were when ordered: name, options, unit price, quantity
- Shipping address, coupon used and the full price breakdown

**Actions:** continue payment or cancel, while the order is unpaid. Cancel with a full refund, only when it is paid and delivery has not started.

**Cancel dialog:** the full amount is refunded, and a used coupon cannot be used again.

**Special states:** can no longer be cancelled (with the reason), refund in progress, refunded, refund failed (tell the shopper the team has been alerted).

### C6. Account settings (P1)

**Show:** name, email, change password, preferred language.

**Special state:** for demo accounts, email and password cannot be changed, with the reason.

## 7. Vendor dashboard screens

### V1. Dashboard frame and store status banners (P0)

**Navigation:** Overview, Products, Orders, Balance, Landing page, Coupons, Subscribers, Store settings. Also a link to view the public store, the language switcher and the account menu.

**Store status banners**, shown on every vendor page:

| Store status | Banner |
|---|---|
| Pending | Waiting for review. The store is not public yet |
| Rejected | The admin's reason, with "Edit and resubmit" |
| Suspended | The reason, and that the dashboard is read-only except for delivery updates on existing orders |
| Active | No banner |

Also show how a read-only page looks while the store is suspended.

### V2. Create store, and edit and resubmit (P0)

For a signed-in person who has no store yet. The same form is used again after a rejection.

**Show:** store name, web address, description, and a live preview of the shopfront. Color and typeface follow the vendor part of the Register design.

- The store name is up to 20 characters.
- The web address uses only lowercase Latin letters, numbers and hyphens. If the store name is Arabic, suggest a Latin address.

**Special states:** address already taken, submitted and waiting for review, rejected (reason shown above the form), too many resubmissions (try again later).

### V3. Overview (P0, stats P1)

The vendor's first page.

- **P0:** store status, pending and available balance, recent orders, and first steps for a new store (add a logo, add a product, build the landing page)
- **P1:** revenue, orders by status, best sellers, low stock

**Special state:** a brand new store with no data.

### V4. Products list (P0)

**Show per product:** image, name, category, price or price range, total stock, status (Draft, Active, Archived) and featured status (P1: not nominated, waiting, approved, rejected).

**Actions:** add, edit, search, filter by status, archive, delete, nominate for the home page (P1).

A product that has been ordered can be archived but not deleted, so explain this in the dialog.

### V5. Add or edit product (P0)

The largest form in the product. Split it into clear parts:

1. **Basics:** name, description, category (one, from the platform's two-level list), status
2. **Images:** upload several and see progress. Max 5 MB each. Images belong to the product, not to one option
3. **Options and variants:** for example color and size. Each combination has its own SKU, price, old price and stock
4. **Simple product:** no options, only one SKU, price and stock

**Special states:** duplicate combination, SKU already used, old price not higher than the price, image too large or wrong type, upload failed, archived variant, leaving with unsaved changes.

### V6. Adjust stock (P0)

A dialog or side panel opened from the product or variant.

**Show:** quantity in stock, quantity reserved by unpaid orders, quantity available, the adjustment, and the resulting quantity.

**Special state:** the new quantity cannot be lower than what is reserved.

### V7. Orders list (P0)

**Show per order:** order number, date, customer, total and the three statuses.

**Actions:** filter by each status, open an order.

**Special states:** no orders yet, no results for these filters.

### V8. Order details (P0)

**Show:** items with SKU, customer and shipping address, price breakdown, platform fee and vendor's share, the three statuses, and a timeline with who made each change.

**Actions**
- Move delivery forward one step: Processing, then Shipped, then Delivered. Available only on confirmed orders
- Cancel and refund in full (P1), only when paid and delivery has not started

**Special states:** waiting for payment, expired, cancelled, refunded, and store suspended (delivery updates still work).

### V9. Balance (P0)

**Purpose:** show what the vendor has earned, what is on hold and what has been paid out.

**Show**
- **Pending:** sales from the last 7 days, still on hold
- **Available:** ready to be paid out
- A list of entries: sale, refund or payout, with date, amount, the related order or payout, and when it becomes available
- A short explanation of the 7-day hold and the 5% fee

**Example sale:** an order total of $343.32 minus a $14.40 fee adds $328.92.

Vendors cannot request a payout or enter bank details here. The admin records payouts.

**Special states:** new store with zero in both, and a **negative balance**, shown as an amount owed with the refunds that caused it. Later sales pay it off.

### V10. Store settings (P0)

**Show:** store name, web address, description and logo (upload, replace). Max 2 MB; the logo is never cropped. Without a logo, the store's initials are shown.

**Danger area:** delete store, with a strong confirmation.

**Special states:** upload error, demo account (store cannot be deleted), suspended (read-only).

### V11. Landing page builder (P1)

**Purpose:** build the store's page from ready-made sections, without code.

**Show**
- The list of sections in order
- A form for the selected section
- A preview of the page, in desktop and mobile widths
- Whether there are unpublished changes, and when the page was last published

**Sections:** Hero, Featured products, Categories grid, Banner, Text and image, FAQ, Newsletter.

**Actions:** add, remove, reorder (with buttons as well as dragging), edit, preview, publish.

Edits save to a draft. Shoppers see nothing new until the vendor publishes. There is no free placement and no custom code.

**Special states:** empty page, a section with errors, saving the draft, publishing, published.

Design the section picker and a form for each of the seven section types.

### V12. Store theme (P1)

Can be part of V11. The vendor picks a main color (any color) and a typeface from a fixed list, with a live preview of the shopfront. Text color on top of the main color is chosen automatically so it stays readable.

### V13. Coupons list (P1)

**Show per coupon:** code, discount, minimum subtotal, dates, times used out of the limit, and status (active, scheduled, expired, off, limit reached).

**Actions:** add, edit, turn on or off.

### V14. Add or edit coupon (P1)

**Show:** code (always upper case), type (fixed amount or percentage), value, and optional minimum subtotal, start date, end date and usage limit, plus an active switch. Mention that each customer can use a coupon once.

**Special state:** code already used in this store.

### V15. Newsletter subscribers (P1)

**Show:** email and sign-up date, with pages and a count.

**Action:** export as CSV.

CommerceHub does not send newsletters, so say that the list is for use in another tool. There is no "send" button.

**Special state:** no subscribers yet, with a link to add the Newsletter section.

## 8. Admin dashboard screens

### D1. Dashboard frame and demo mode (P0)

**Navigation:** Overview, Stores, Orders, Alerts (with the number open), Payouts, Categories, Featured products, Users. Also the language switcher and account menu.

**Demo mode:** the demo admin can see every screen and every button, and buttons look normal. Design:
- A banner that stays visible: "Demo mode: you can explore all actions but not execute them."
- A toast shown after any action: it is not allowed in the demo environment

### D2. Stores and review queue (P0)

- **Review queue:** pending stores, oldest first, with the store name, owner, date submitted, and whether it is a resubmission
- **All stores:** search and filter by status (pending, active, suspended, rejected)

**Special state:** nothing to review.

### D3. Store details and review (P0)

**Show:** store name, web address, description, logo, owner, status, a timeline of status changes with reasons, balance, number of newsletter subscribers (never the emails), and links to its orders and payouts.

**Actions by status**

| Status | Actions |
|---|---|
| Pending | Approve, Reject (reason required) |
| Active | Suspend (with a reason the vendor will see) |
| Suspended | Reactivate |
| Rejected | None. The vendor must resubmit |

**Suspend dialog:** explain that the storefront closes, unpaid orders expire, and paid orders can still be delivered or cancelled.

### D4. Categories (P0)

A two-level list. Each category has an **Arabic and an English name, both required**, and an optional parent.

**Actions:** add, edit, choose a parent.

**Special state:** a third level is not allowed, with the reason.

### D5. Orders list (P0)

Like V7, for every store. Adds the store name and a store filter.

### D6. Order details (P0)

Like V8, with the store and a full timeline that also shows the payment event behind each change.

**Actions:** cancel and refund in full (P1), only when paid and delivery has not started. The admin does not change delivery status.

### D7. Alerts inbox (P0)

**Purpose:** make sure no customer who paid is forgotten.

**Show per alert:** type, short message, store, order, date raised. Open alerts first: those that need action, then the rest, each newest first. Resolved alerts stay in a separate view, with who resolved them, when, and the note.

| Type | Meaning |
|---|---|
| Refund failed | A customer is still owed money. The most urgent |
| Refunded: amount did not match | The payment was different from the order total |
| Refunded: order was no longer payable | The payment arrived after the order expired |
| Payment message failed | A message from Stripe could not be processed. It may have no order |

**Actions:** open the order, mark as resolved with an optional note.

**Special state:** no open alerts, shown as good news.

### D8. Payouts (P0)

**Purpose:** record money paid to a vendor outside CommerceHub. This screen does not send money, and it must say so.

**Show**
- Stores with their pending and available balance
- Payouts for each store: amount, reference, note, who recorded it, and when

**Record payout form:** store, available balance, amount, reference, note.

**Special states:** amount higher than the available balance, nothing available to pay out, negative balance (no payout possible).

### D9. Users list (P0)

Read-only: name, email, roles (shopper, vendor, admin), their store if any, and the date joined. Search, with pages.

### D10. Featured products (P1)

Chooses what appears on the home page.

- **Nominated by vendors:** approve or reject
- **Featured now:** the current list
- **Feature directly:** find any product and feature it

**Show per product:** image, name, store, price.

**Special state:** no nominations waiting.

### D11. Overview and platform stats (P1)

**Show:** sales volume, commission earned, top stores, and shortcuts to stores waiting for review and open alerts.

Label commission as **gross** (before Stripe's fees, and after commission returned through refunds).

## 9. Emails (P1)

One shared layout in Arabic (right-to-left) and English. Keep it simple enough for common email apps.

| ID | Email | Must include |
|---|---|---|
| E1 | Order confirmation | Order number, store, items, price breakdown, shipping address, link to the order |
| E2 | Order cancelled or refunded | Order number, store, amount, why, and what happens next |
| E3 | Store approved | Store name, link to the dashboard, first steps |
| E4 | Store rejected | The admin's reason, link to edit and resubmit |

## 10. Do not design

**Maybe later (P2):** saved addresses, a temporary sandbox store for visitors, sales trend charts, images per variant, advanced filters, alert emails to admins.

**Not part of the product:**
- One cart or checkout across stores, or guest checkout
- Reviews, ratings, wishlists or messages between shoppers and stores
- Returns, exchanges or partial refunds
- Staff accounts for a store, or more than one store per person
- Bank details, payout requests or Stripe account setup for vendors
- Sending newsletters
- Other currencies, other languages or a dark theme

## 11. Open questions, now decided

All open questions were decided on 2026-12-12. [DECISIONS.md](DECISIONS.md) has the full list with the reasons.

| # | Question | Decision |
|---|---|---|
| 1 | The PRD never describes "Set a new password" (A1) or "Account settings" (C6), but other requirements depend on them. Include both? | Yes |
| 2 | Where does a tile in the storefront's categories grid lead? The PRD has no store category page. | It filters the store's product grid on the same page |
| 3 | The footer links to "How it's built", but no page is defined. Design one or remove the link? | No page. Link it to the case study when that is public, and hide it until then |
| 4 | The admin users list (D9) is in the spec but not in the PRD. Include it? | Yes, read-only |
| 5 | The vendor option in the Register design asks for store name, color and typeface, but not web address or description. When are those asked for? | Right after registration, using V2 |
| 6 | The auth flow needs two emails the PRD doesn't list: password reset and email verification. Design them? | No separate design. They reuse the shared email layout, see build notes 24 |

## 12. What to deliver

- One normal web page per screen, in English, 1440 px wide. No mobile, tablet, Arabic or state versions.
- One HTML file per screen, in the same form as the existing auth screens: `screens/<area>_screens/<screen_name>/code.html`. Areas: `website`, `auth`, `user_dashboard`, `vendor_dashboard`, `admin_dashboard`, `email`.
- Invented store and product names only. No real brands, reviews or customer numbers.

**Files to send with this brief**

- `DESIGN.md`
- `design-drafts/home-draft-6-high-street.html`
- The `screens/auth_screens/` folder
