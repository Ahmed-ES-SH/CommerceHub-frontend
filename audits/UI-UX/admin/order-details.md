# Order details — `/{locale}/admin/orders/{number}`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/admin/orders/CH-000123 (and `/ar/admin/orders/CH-000123`) · order: Copper Kettle, confirmed, paid, not started · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (record page) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: "Cancel and refund" was **not** pressed, so whether it asks for confirmation could not be checked. Sample customer details shown on the page are not repeated here.

**Shell:** top bar, side navigation and page header as in `overview.md` (S1–S7 apply; S5 seen here too). The record header has "Back to orders", "Order CH-000123" at display size, "Placed by … on Dec 12, 2026, 3:12 PM" and three labelled status pills (Order / Payment / Delivery).

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 4 | Three status pills in the header, money split, a full "What happened" log with what changed and why ✓ |
| H2 Match system / real world | 3 | Excellent plain explanations ("Message from Stripe: … paid $113.04. It matches the order total."); Arabic copy assumes the customer's gender (see RTL) |
| H3 User control and freedom | 3 | Back link, "Open store"; cancel sits apart at the bottom |
| H4 Consistency and standards | 2 | Section headings at display size, one of them clipped; Awning Mist panel; marigold used as a chart colour (F1, F4, F6) |
| H5 Error prevention | 3 | Cancel is isolated in its own block, in Error Brick, with the consequence spelled out ("gets the full $113.04 back. The items return to Copper Kettle's stock.") ✓; confirm step not verified |
| H6 Recognition rather than recall | 3 | Product photos, variant, SKU and unit price on each item ✓ |
| H7 Flexibility and efficiency | 2 | No link from customer to their user record, no copy for order number, no delivery/shipping detail, no partial refund (F5) |
| H8 Aesthetic and minimalist design | 2 | Display headings eat ~70px per card; Store card half empty (F2) |
| H10 Help and documentation | 4 | "What happened" explains every state change with a reason ✓ |
| H9 | n/a | No error state seen |
| **Total** | **26/36 (72%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Regions with headings, `<dl>` for money, a labelled event list, Cancel described by a heading + paragraph ✓; the "Items" heading's accessible name is "Items 3 items" (F7) |
| Performance | 3 | Two product photos; fast |
| Theming | 2 | Display face for every h2, a heading overflowing its card, marigold as a data colour, Awning Mist panel (F1, F4, F6) |
| Responsive | 3 | Single column at 500px with no overflow; the clipped heading only happens at desktop widths |
| Implementation integrity | 2 | "Customer" heading runs past its card and is cut by the next card at 1440 (F1) |
| **Total** | **13/20** | **Acceptable** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the content is rich, but display-size headings take ~70–120px per card ("Customer paid" and "Where the money is now" wrap to two lines), the Store card has ~110px empty above its button, and the money panel ~80px empty under its rows |
| R2 – photos on product and store cards | **Partial** – item rows show product photos ✓; the Store card shows a "CK" monogram, not the store's photo or logo |

## Verdict
Functionally the strongest admin page: an operator can understand the whole life of the order, where every dollar sits, and what cancelling will do, without leaving the page. The "What happened / What changed / Why" log is excellent and worth copying to the vendor order page. Visually it overreaches: every section heading uses the hero-size display face, which breaks one heading out of its card and makes a tool page look like a poster.

## What works
- "What happened": each event with who/what (Stripe, customer), time, what changed (from → to), and why. Best-in-class H1/H10.
- "Where the money is now": store share (on hold until Dec 19) vs platform fee, as a bar plus text ✓.
- "Cancel this order?" is a separate block at the end, Error Brick line button, with the exact consequence in words ✓ (Error Brick rule ✓).
- Items list with photo, quantity, variant, SKU, line total and unit price (R2 ✓ for products).

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | WCAG 1.4.10, Implementation | "Customer" heading at 1440 | The display-size h2 is wider than its ~190px card: "Custom…" runs past the card's edge and is covered by the "Store" card. | Use a section-heading step that fits: `text-xl font-semibold` (or `font-display text-2xl` at most) with `min-w-0 break-words`; and give the grid real tracks: `grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]`. |
| F2 | P2 | R1, H8 | All section headings; Store card | Every h2 ("Items", "Customer", "Store", "Customer paid", "Where the money is now", "What happened") is set in Anybody at ~50px; two wrap to two lines. The Store card stretches to the Items card's height and leaves ~110px empty. | h2 → `text-lg font-semibold` (Familjen) with a 1px Kerb Line under it; `items-start` on the card grid so side cards don't stretch; move Customer and Store into one "People" card with two columns. Saves ~250px. |
| F3 | P2 | R2, H6 | Store card | Store identified by a "CK" tile. | Store logo / cover thumbnail (`size-12 rounded-[8px] object-cover`), monogram fallback only. |
| F4 | P2 | Market Light, Two Layers | "Where the money is now" | The platform-fee slice of the bar is marigold, the action colour; the panel is Awning Mist. | Fee slice in Awning Cobalt (platform) or Dusk Ink with a hatched pattern; store share in Night Ink; panel on white/pavement like the rest. Keep the text rows (they carry the meaning). |
| F5 | P2 | H7 | Customer / delivery | The customer name and email aren't links to the user record; there is no shipping method, tracking number or delivery date (delivery "Not started" for 3 days with no hint who to chase); only full cancel is offered, no partial refund. | Link the name to `/admin/users/{id}`; add a "Delivery" card (method, tracking, last update); add "Refund an item" as a line button inside each item row (opens a confirm with amount). Add a copy button for the order number (`aria-label="Copy order number"`). |
| F6 | P3 | DESIGN.md (no identical bordered cards) | Containers | White bordered 20px cards for every section plus one Awning Mist panel; the "Why" boxes are pavement cards nested inside a card. | Flat sections on pavement with Kerb Line dividers; "Why" as plain Dusk Ink text with a 2px start border (`border-s-2 border-kerb-line ps-3`). |
| F7 | P3 | WCAG 2.4.6 | "Items" heading | The count "3 items" sits inside the h2, so the heading reads "Items 3 items"; visually the count shows as "3items" with almost no gap. | Keep the count outside the heading (`<p className="text-sm text-dusk-ink ms-auto">`). |
| F8 | P1 | H5 (not verified) | "Cancel and refund" | It refunds money and cancels a paid order. If it acts on one press, that is a costly slip. | Confirm dialog naming the order and amount ("Cancel CH-000123 and refund $113.04 to the customer?"), a required reason select, Error Brick filled confirm + "Keep order" (initial focus). |

## Arabic / RTL
- Mirrors correctly: back arrow, pills and cards swap, item photos at the inline start, money "52.00 US$" ✓, Lalezar headings (and "العميل" fits its card, unlike English) ✓.
- **SKU line reverses:** "SKU CPK-301-1" displays as "CPK-301-1 SKU". Wrap the whole token in `<bdi dir="ltr">SKU CPK-301-1</bdi>`, or translate the label (`رمز المنتج`) and wrap only the code.
- **Gendered verbs for the customer:** «أرسله Mona Hassan», «يستعيد Mona Hassan المبلغ», «دفع Mona Hassan» use masculine forms for every customer. Rewrite with neutral structures: «أرسل الطلب: Mona Hassan», «يُعاد المبلغ كاملًا إلى العميل»، «وصل الدفع من العميل».
- **Numeric dates** («2026/12/12، 3:12 م»); use the medium date style (see `alerts.md`).
- No overflow at 1440px.

## Mobile (500px)
- Single column; all cards fit; Cancel stays last with its consequence ✓. ~2,700px tall, mostly because of the display headings (F2).
- Shell: see `overview.md` S3/S4.

## Admin vs vendor order page
- Admin adds "Where the money is now", "What happened" and the store card; the vendor order page (see `../vendor/order-details.md`) should get the same event log.
- Both put the destructive action last; admin explains its consequence better.
