# Cart — `/{locale}/cart`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/cart (and `/ar/cart`), empty and with two demo items from two stores (Ramen bowl from Copper Kettle, Celadon tea mug from Salt Lane Tea) · **Viewports:** 1440×900, 500×900 · **Mode:** Review + act · **Method:** see `../METHOD.md`

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 4 | Per-bag subtotal, free-shipping progress bar with exact remainder, live quantity, "You'll sign in first" before checkout; header count updates; add toast "Added Ramen bowl to your Copper Kettle bag" with "View cart" |
| H2 Match system / real world | 4 | Bags per store is the platform's promise made visible; "excl. tax and shipping" |
| H3 User control and freedom | 3 | Stepper, Remove, Visit store; no undo after Remove (not tested) |
| H4 Consistency and standards | 3 | Bag drawing, fascia band and kerb match DESIGN.md; "More fronts on the street" reuses the text-only directory rows (F5) |
| H5 Error prevention | 3 | Minus disabled at 1; Remove is a plain text button with no confirmation (fine if undo exists) |
| H6 Recognition rather than recall | 3 | Item photo, variant ("1 L", "300 ml"), unit price |
| H7 Flexibility and efficiency | 2 | No overall summary for several bags; no marigold "next step" anywhere; each bag needs a separate checkout (by design) (F3, F4) |
| H8 Aesthetic and minimalist design | 2 | Each one-item bag is ~380px tall on desktop (~900px on phone); the awning takes ~270px for a page title; empty state is a big dashed box with a display-size title (F1, F2, F6) |
| H9 Error recovery | n/a | No error reachable without submitting |
| H10 Help and documentation | 3 | Lede "Each store packs its own bag. Check out one bag at a time." |
| **Total** | **27/36 (75%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Each bag is a labelled region, stepper buttons name the item, progressbar is labelled; **"Remove" buttons don't name the item** (two identical "Remove" in a row) (F7); unit price and "excl. tax" run together in the tree ("$34.00excl. tax") |
| Performance | 4 | Light page; SVG bags |
| Theming | 4 | Store layer on each bag (fascia, tint, bag colour, face) and platform layer elsewhere – the Two Layers Rule at its best |
| Responsive | 2 | At 500px each bag stacks drawn bag → item → summary: ~900px per one-item bag; the second bag's checkout is ~2 screens down (F2) |
| Implementation integrity | 3 | Matches DESIGN.md's "Cart sheet and checkout: bags, one per store" |
| **Total** | **16/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Fail** – tall awning, ~200px drawn bag column and ~150px of empty white under each single item row; on phones a one-item bag is a full screen; empty cart is a large dashed box and nothing else |
| R2 – photos on product and store cards | **Pass** for cart items (photo thumbnails) · **Fail** for "More fronts on the street" (store rows, no photo) |

## Verdict
The most distinctive cart I've seen in a marketplace demo: one bag per store, drawn in the store's colour and face, each with its own subtotal, shipping progress and checkout. It explains the multi-store model better than any copy. It is also the page where R1 bites hardest: the bag illustrations and generous panels make a two-item cart three screens long on a phone.

## What works
- Bags per store with their own subtotal, "excl. tax and shipping", free-shipping progress ("$266.00 more for free shipping") and their own "Check out" – the platform goal made tangible.
- Strong feedback loop: toast with the exact words ("Added Ramen bowl to your Copper Kettle bag"), header count "Cart, 2 items", per-item accessible names on the stepper.
- "You'll sign in first." under Check out – sets expectations before the click.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | Bag layout (desktop) | Each bag is a 3-column panel: drawn bag (~200px) · item card · summary card. With one item the item card is ~270px tall for a 110px row, leaving ~150px of empty white; the bag section is ~380px. | Let height follow content: `items-start` on the bag grid, item card `self-start`, summary `lg:sticky lg:top-24`. Shrink the drawn bag to `w-28` (≈112px) and put it in the fascia row as a small mark, or drop it below 2 items. Target ~200px per one-item bag. |
| F2 | P1 | R1, H7 | Mobile bags (500px) | Drawn bag (≈200px) → item card → summary card → kerb: ~900px per one-item bag; two bags ≈ 2 full screens before "More fronts". | On `<md`: hide the drawn bag (`hidden md:block`), show the store's fascia with "1 item · $34.00" and put Subtotal + "Check out" in one row under the items (`flex items-center justify-between gap-3`). Keep the progress bar as a thin line. |
| F3 | P2 | H7, Market Light | Cart overview | With several bags there is no summary ("2 bags · $53.00 before tax") and no obvious next action; every Check out is the same line button, so nothing is marigold on the page. | Add a slim summary bar under the awning: `2 bags from 2 stores · $53.00 excl. tax and shipping`. Make the *first* bag's Check out marigold (`bg-[#ffc531] text-[#1b1a3a]`), others line – one marigold per region as DESIGN.md asks. |
| F4 | P2 | H7 | "You'll sign in first." | Checkout requires sign-in; there is no guest path and no way to sign in once for all bags. | Offer "Check out as guest" (email only) on the checkout page, or a "Sign in once for all bags" link here (`text-[#2234c9] underline`). |
| F5 | P2 | R2 | "More fronts on the street" | Text-only store rows (name, description, Visit) – same as the `/stores` directory. In a cart, a cross-sell should show what you could add. | Replace with a 4-up row of products from other stores (`ProductCard`, photos) titled "Add from another store", or store cards with cover photos (reuse the suspended-store page's photo cards). |
| F6 | P2 | R1, H8 | Empty cart | Awning ("Your cart") + a ~640×320px dashed box with a bag icon, a display-size "Your cart is empty" (DESIGN.md: empty-state title 1.25rem), and two buttons. Two headings say the same thing; nothing to buy is shown. | Title at `text-xl font-semibold` (Familjen Grotesk), box `p-6`, and below it a 4-up "Featured on the street" `ProductGrid`. Drop the awning lede-less hero on the empty state, or make the h1 the empty message. |
| F7 | P1 | WCAG 2.4.6 / 4.1.2 | Remove buttons | Accessible name is just "Remove" for every item; a screen-reader user hears "Remove, Remove". | `aria-label={t('removeItem', { name })}` → "Remove Ramen bowl from your Copper Kettle bag". |
| F8 | P3 | H8 | Item row | The product name wraps to two lines ("Ramen / bowl") in a narrow column while ~200px sits empty between the stepper and the line total. | `grid grid-cols-[72px_minmax(0,1fr)_auto_auto_auto] gap-4` with the name column flexible; put unit price + "excl. tax" on one line with a space (`<span className="ms-1">`). |
| F9 | P3 | R1 | Awning on /cart | ~270px awning for a title and one line. | Compact awning variant for utility pages: `pt-8 pb-6`, scallops 20px, h1 at headline (not display) size. |

## Arabic / RTL
- Mirrors correctly: drawn bag on the right, item in the middle, summary on the left; "زُر المتجر" at the inline end; progress bar fills from the right ✓; stepper mirrored ✓.
- Lalezar "سلتك" with no tracking ✓; Western digits "34.00 US$" ✓; "قطعة واحدة" / "قطعتان" pluralised correctly ✓ ("السلة، فيها قطعتان").
- Unit price wraps badly: "34.00 US$ غير" on one line and "شامل الضريبة" on the next. Keep the tax label together: `<span className="whitespace-nowrap">غير شامل الضريبة</span>`, or put it on its own line by design.
- Empty-cart accessible name "السلة، فيها لا قطع" reads unnaturally; use "السلة فارغة".
- No overflow at 1440px.

## Mobile (500px)
- Header collapses to logo, language, account, cart ✓.
- Bags stack vertically: drawn bag on top, then item, then summary (F2). Remove sits under the stepper – fine.
- "More fronts on the street" rows wrap well; still no photos (F5).
