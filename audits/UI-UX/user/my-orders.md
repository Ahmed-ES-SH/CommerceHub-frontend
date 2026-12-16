# My orders — `/{locale}/orders`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/orders (and `/ar/orders`) · **Signed in as:** the site's demo shopper (Mona Hassan, 6 orders) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (shopper dashboard) · **Method:** see `../METHOD.md` · **Checked:** 2026-12-16

Signed out, the route shows "Loading your orders…" for about a second and then redirects to `/{locale}/login?next=/{locale}/orders`. That path is covered at the end of this file.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 4 | Every order shows Order, Payment and Delivery status in words with an icon. |
| H2 Match system / real world | 3 | "3 items" next to two photos and two names: the count is the quantity, not the number of products (F4). |
| H3 User control and freedom | 3 | Expired and cancelled orders give no next step, such as buying again (F3). |
| H4 Consistency and standards | 3 | The store blocks match the cart's bag-per-store model. |
| H5 Error prevention | 3 | Nothing destructive on the list. |
| H6 Recognition rather than recall | 3 | Product photos and store names in each store's own face make orders easy to recognise. |
| H7 Flexibility and efficiency | 2 | There is no search, status filter or store filter (F2). |
| H8 Aesthetic and minimalist design | 2 | Each order card is about 450px tall, so only two orders fit on a 900px screen (F1). |
| H9 Error recovery | n/a | No error state was seen. |
| H10 Help and documentation | n/a | Not needed on a list. |
| **Total** | **23/32 (72%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Each card is one link with a clear name ("See order CH-000123 from Copper Kettle"). The "See order" text looks like a button but isn't one (F7). |
| Performance | 3 | Up to 2 full photos per card. Lazy-loading below the fold is assumed, not verified. |
| Theming | 4 | Store blocks use each store's colour and face (Two Layers, Own Type). The platform canopy stays cobalt. |
| Responsive | 3 | At 500px the photos stay beside the details and stay readable. Each card is about 430px tall. |
| Implementation integrity | 3 | Matches DESIGN.md closely. |
| **Total** | **16/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – tall order cards (two per screen), a 190px canopy for one line of text, and an empty half in "Still in your cart" |
| R2 – photos on product and store cards | **Pass** – every order shows its product photos. Stores appear by name, colour and face, with no store photo (the root cause is in Open your store, F1 there) |

## Verdict
A strong, clearly CommerceHub page: each order sits in its store's own colours, with real product photos and three plain status lines. The problem is density. Orders are cards built for a showcase, not rows built for scanning, so six orders take two and a half screens.

## What works
- The three status lines (Order, Payment, Delivery) with icons and words answer "where is my order?" without opening it.
- Product photos on every order make R2 work exactly as intended.
- "Still in your cart" reminds the shopper of an unpaid bag and links to the cart.
- Each whole card is one link with a full, descriptive name.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | Order cards | Each card is about 450px tall at 1440px: two 200px photos stacked beside a details panel. Only two orders show per screen, and six take about 2.5 screens. | Make each order a row: a strip of 64px photos (`flex -space-x-3`, `size-16 rounded-xl object-cover ring-2 ring-white`), then order number, date and total, then the three statuses inline as small pills (`flex flex-wrap gap-2`). Keep the store header band. Aim for about 160px per order on desktop, in `grid lg:grid-cols-2 gap-4`. |
| F2 | P2 | H7 | Above the list | No way to find one order: no search, no status filter, no store filter. Six orders is fine; sixty won't be. | Add a filter row under the canopy: status tabs (All · On the way · Delivered · Cancelled) as line pills with counts, and a search field for order number or product name. Keep the filter in the URL (`?status=`). |
| F3 | P2 | H3 | Expired (CH-000079) and cancelled (CH-000091) orders | These cards show their status and then nothing to do. | Add a secondary "Buy again" action that puts the same items into that store's bag. It fits delivered orders too. |
| F4 | P2 | H2, H6 | Card header "3 items" / "2 items" | Copper Kettle says "3 items" with 2 photos and 2 names. Salt Lane Tea says "2 items" with 1 photo. Shoppers will think a product is missing. | Show the quantity on the photo (`absolute bottom-1 end-1` badge "×2"), and word the count as "2 products · 3 items", or count products only. |
| F5 | P2 | R1 | Canopy | About 190px of canopy for a title, one line and two tab buttons. | Bring the canopy to about 120px on this page (`py-8`), with the tabs on the title row. |
| F6 | P2 | R1, R2 | "Still in your cart" | A dark band with one bag drawing on the left and a sentence on the right. About half of it is empty, and it shows no product photo. | Show each waiting bag as a compact row: store name in its face, its product photos (`size-12`), subtotal and a "Check out" button for that bag. Hide the band when the cart is empty. |
| F7 | P3 | WCAG 2.4.7, H4 | "See order" inside each card | Styled as an outlined button but it is plain text inside the card link. Fine for pointer users, but keyboard focus must clearly ring the whole card. | Keep the single link. Add `focus-visible:ring-2 ring-offset-2 ring-cobalt` on the card, and style "See order" as text with an arrow, not as a button. |

## Arabic / RTL
- The layout mirrors correctly: canopy title on the right, store blocks in RTL order, statuses translated (مؤكّد، مدفوع، لم يبدأ).
- **Bug:** the product list joins English names with the Arabic comma inside an RTL paragraph. It renders as "Ramen ،Speckled stoneware mug bowl", splitting "Ramen bowl". Wrap each name in `<bdi>` and put the `، ` separators outside them.
- Dates use Arabic month names here ("12 ديسمبر 2026") but numbers on Order details ("12‏/12‏/2026"). Pick one format for both pages (cross-site issue 4).
- Prices read "113.04 US$", the same as the rest of the Arabic site.
- The Arabic canopy title is visibly smaller than the English one (Equal Languages rule). Size the Arabic display face up to match.

## Mobile (500px)
- Header collapses to logo, language, person icon and cart ✓.
- Each order is about 430px tall, so one order per screen. F1's row layout would fit three or four.
- The canopy with its two tab buttons takes about 250px before the first order.

## Signed-out visit
- The route shows "Loading your orders…" outside `<main>`, so the skip link has no target, then redirects to sign-in and keeps `?next=`. Check the session in `middleware.ts` and redirect before rendering. On the sign-in page, say why ("Sign in to see your orders"), see `../auth/sign-in.md`.
- Your site paths list says shopper pages open on sample data. On the live site they need sign-in.
