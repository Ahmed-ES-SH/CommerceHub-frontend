# Payment result — `/{locale}/checkout/{store}/return?order={id}`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/checkout/copper-kettle/return?order=CH-000123 (and the `/ar` version), plus the same path with no `order` parameter · **Viewports:** 1440×900, 500×900 · **Mode:** Review only · **Method:** see `../METHOD.md`

Note: I was signed out. The page showed the sample order (2 × Speckled stoneware mug, 1 × Ramen bowl, paid) with the buyer's full name and street address. Only the "paid" state was reachable; a failed, cancelled or pending payment could not be produced without paying.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | `role="status"` "Your order is confirmed", a "Paid" badge, order number and date in a dark bar. Missing: whether a confirmation email was sent and when the store will ship |
| H2 Match system / real world | 4 | "Copper Kettle has your order and will get it ready to ship." – says who acts next, in plain words |
| H3 User control and freedom | 3 | "Go to cart" (marigold) and "Keep shopping"; no link to the order itself or to "My orders" (F4) |
| H4 Consistency and standards | 3 | Same awning, bag drawing, kerb and receipt `dl` as cart/checkout; "What you bought" and "Still in your cart" use display-size headings (F6) |
| H5 Error prevention | 3 | Nothing to get wrong here; "Still in your cart" reminds the user other bags are unpaid |
| H6 Recognition rather than recall | 4 | Photo, variant, quantity × unit price and line total for each item; full receipt |
| H7 Flexibility and efficiency | 2 | No print/download receipt, no "View order", no way to contact the store (F4) |
| H8 Aesthetic and minimalist design | 2 | ~480px awning with a three-line display h1 and a drawn bag; the Receipt card is stretched to the items' height with ~200px empty above the totals; "Still in your cart" fills half the width (F1, F2, F3) |
| H9 Error recovery | 1 | Without `?order` the URL shows the generic "Page not found" (title still "Your payment"); no "payment not completed / try again" state seen (F5) |
| H10 Help and documentation | 2 | No "what happens next" (email, shipping time, where to track) – the checkout page had one, this page drops it (F4) |
| **Total** | **27/40 (68%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Status region announces the result; receipt and order meta are `dl`s; item photos have alt text. Arabic order number misaligned in its cell (see Arabic) |
| Performance | 4 | Light page; SVG bags |
| Theming | 4 | Platform awning, store-coloured bag, Salt Lane Tea's own fascia and face for the unpaid bag – Two Layers held |
| Responsive | 3 | Stacks cleanly at 500px; awning grows to ~600px because the drawn bag drops under the h1; actions ~2.5 screens down |
| Implementation integrity | 2 | Opening the sample return URL removed my own Copper Kettle bag from the cart (header 2 → 1) though the order's items differ; a signed-out visitor sees a name and street address from an order id alone (F7, F8) |
| **Total** | **16/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – order bar and items are dense and useful, but the awning takes half the first screen, the Receipt card has ~200px of empty space, and "Still in your cart" leaves half the row empty |
| R2 – photos on product and store cards | **Pass** – bought items and the item still in the cart use product photos; no store cards |

## Verdict
The success state is clear and on-brand: big confirmation, paid badge, order number, full receipt, and a smart "Still in your cart" nudge that fits the one-bag-per-store model. It is thin on what happens next (email, shipping, where to find the order) and has no failure state at all – a missing order id falls to a 404. Two behaviour issues need a developer's eye: the page empties the store's cart bag regardless of what the order contained, and it shows a buyer's address to anyone with the order id.

## What works
- Unmistakable result: marigold check, h1, `role="status"`, and a "Paid" badge with an icon plus text (not colour alone).
- "Still in your cart" with the other store's bag, item photo and price, and a marigold "Go to cart" – the right next step on a multi-store platform.
- Receipt repeats the exact cost breakdown from checkout (subtotal, shipping, tax 14%, total).

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8 | Awning | ~480px awning: check badge, three-line display h1, a drawn bag on a shelf. On phones it is ~600px with the bag under the title. | Compact success awning: `pt-8 pb-6`, h1 one line at `text-4xl lg:text-5xl`, check inline (`flex items-center gap-4`). Hide the drawn bag on `<md` (`hidden md:block`) and cap it at `w-32` on desktop. R1 wins over DESIGN.md's display size here. |
| F2 | P2 | R1 | Receipt card | The card stretches to match "What you bought"; Receipt heading at the top, totals at the bottom, ~200px empty between. | `items-start` on the two-column grid, Receipt `self-start lg:sticky lg:top-24`; put the totals directly under the heading (`space-y-3`). |
| F3 | P3 | R1 | "Still in your cart" | One bag card fills half the width; the other half is empty and the actions sit on their own row below. | Put the bag card and the actions side by side: `grid lg:grid-cols-[minmax(0,1fr)_auto] items-center gap-6`; or show the bag as a slim row (fascia + photo + price + "Check out this bag" marigold) at full width. |
| F4 | P2 | H10, H7, H3 | After the receipt | No "We emailed a receipt to …", no expected shipping time, no link to this order in "My orders", no print, no contact for the store. | Add a compact "What happens next" `ol` (reuse the checkout's 1-2-3, now ticked to step 2) and a link row: `View this order` (to the order page), `Print receipt` (`window.print()` with `print:` styles), `Contact Copper Kettle`. Keep "Go to cart" as the only marigold. |
| F5 | P1 | H9 | Missing / failed payment | `/return` without `order` shows the generic "Page not found" (under the title "Your payment"). A buyer coming back from a cancelled or failed Stripe payment needs a clear state. | Handle states in the route: `status=paid` → this page; `pending` → "We're confirming your payment" with polling; `failed/cancelled` → "Payment didn't go through. Your bag is still in your cart." + marigold "Try again" (to checkout) and "Go to cart". Use `notFound()` only for an unknown store. |
| F6 | P3 | H4, H8 | Section headings | "What you bought" and "Still in your cart" at display size for short lists. | `text-xl font-semibold` (Familjen Grotesk) inside cards; `text-2xl` for "Still in your cart". |
| F7 | P1 | Implementation | Cart side effect | Opening the return URL for sample order CH-000123 removed the Copper Kettle bag from my cart (header count 2 → 1) even though the order held different items. A refresh or a shared link can wipe a real bag. | Clear the bag only from the server-confirmed order for this session (`order.cartId === session.cartId`), and only the lines that were bought; never on page view of an arbitrary order id. |
| F8 | P1 | Privacy | "Shipping to" | Signed out, the page shows a full name and street address from the order id in the URL alone. | Require the buyer's session or a signed, short-lived token on the return URL; when neither is present show only the status and order number, and mask the address ("Alexandria, Egypt"). |
| F9 | P3 | Repeat issue | Language switch | EN/عربي links drop `?order=…`, so switching language lands on the 404 (F5). | Build the switch href from `usePathname()` + `useSearchParams()`: `` `${altPath}?${searchParams.toString()}` ``. |

## Arabic / RTL
- Mirrors correctly: check badge and h1 on the right, drawn bag on the left; items list and receipt columns swapped ✓.
- Lalezar h1 "تم تأكيد طلبك" with no tracking ✓; Readex Pro body ✓; date "12 ديسمبر 2026" with Western digits ✓; prices with RLM ("52.00 US$") ✓; "3 قطع" pluralised ✓.
- Order number "CH-000123" is pushed to the inline end of its cell, away from its label "رقم الطلب", so it reads as if it belongs to the Date column. Isolate it instead of flipping the whole cell: `<dd className="text-start"><bdi>{order.number}</bdi></dd>` (no `dir="ltr"` / `text-left` on the `dd`).
- Item rows: English product names and sizes align to the left (inline end) while "2 × 26.00 US$" aligns to the right, so each row has two alignments. Use `<bdi>` for names and keep the text block `text-start`.
- Vendor content (product names, the address) stays English – expected for seller data, but the address mixes Arabic commas with English parts; render it with `<bdi>` per line.
- No overflow at 1440px.

## Mobile (500px)
- Awning ~600px: h1 on two lines, then the drawn bag (F1).
- Order bar stacks into three rows (number, date, payment) – fine, but could be a 2-column grid (`grid grid-cols-2 gap-4`) to save ~80px.
- Items, address, receipt and "Still in your cart" stack cleanly; the cart bag card is ~400px for one item (drawn bag on top); "Go to cart" and "Keep shopping" are full-width and ~2.5 screens down.
