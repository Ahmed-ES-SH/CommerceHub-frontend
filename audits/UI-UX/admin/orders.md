# Orders — `/{locale}/admin/orders`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/admin/orders (and `/ar/admin/orders`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (table) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: filters were not changed and page 2 was not opened.

**Shell:** top bar, side navigation and page header as in `overview.md` (S1–S7 apply); "Orders" is the current nav item.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | The one order needing the operator ("Refund failed", $87.96, CH-000119) leads; "25 orders" and "Showing 1 to 10 of 25" ✓ |
| H2 Match system / real world | 3 | Order / Payment / Delivery as three separate, plainly named dimensions; "4 items" under the customer |
| H3 User control and freedom | 3 | Filters and store picks are links/params; Back works |
| H4 Consistency and standards | 3 | Same filter selects, pills and row layout as the vendor Orders page ✓; order numbers are Night Ink here but cobalt links on phones and the vendor Overview (F5) |
| H6 Recognition rather than recall | 3 | Product photo + order number + date + store monogram on every row ✓ |
| H7 Flexibility and efficiency | 2 | No search (order number, customer), no sorting, no date range, no export; pagination is "Next" only (F2) |
| H8 Aesthetic and minimalist design | 2 | Two ~230px panels before the table; the store picker repeats the Store select (F1) |
| H10 Help and documentation | 2 | Nothing explains how order / payment / delivery states combine ("Cancelled" + "Refund failed" + "Not started") |
| H5, H9 | n/a | Read-only list |
| **Total** | **21/32 (66%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Real table with caption and headers, labelled selects, live "25 orders" status, pagination as a labelled nav, status = icon + text ✓; row links use the order number only ✓ (better than vendor) |
| Performance | 3 | Ten 40px thumbnails + one large photo; quick |
| Theming | 3 | Platform layer; marigold "Open order" once ✓; display h2s, Awning Mist panel and monogram tiles drift (F3, F6) |
| Responsive | 3 | Filters fold behind "Filters", rows become cards with photos ✓; store-tile row is cut at the screen edge with no scroll cue (F7); ~3,700px tall |
| Implementation integrity | 3 | Shares components with the vendor list ✓; small drifts |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the table is dense (~57px rows), but the "Refund failed" and "All orders" panels take ~230px with display headings, and the store picker's mist panel is half empty below its tiles. The table starts ~400px down |
| R2 – photos on product and store cards | **Partial** – every order row and phone card shows a product photo ✓, and the urgent panel shows one ✓; the six store tiles in "Pick a store" and the Store column use initials only (no store photo or logo) |

## Verdict
A solid, readable cross-store order list that shares the vendor's components, which is good for consistency. It opens with the one order that needs a person. For a platform operator the missing basics matter more here than on the vendor side: with orders from many stores, there's no way to find "the order Mona Hassan complained about" without paging.

## What works
- Urgent order first: photo, number, amount, who is owed, store, one marigold "Open order" (Market Light ✓). Same pattern as vendor "Next to prepare" ✓.
- Product photo thumbnail at the start of every row and every phone card (R2 ✓ for products).
- Three status columns with icon + text; "Refund failed" in Error Brick with an icon; ended states (Expired, Cancelled, Refunded) muted.
- Accessible table: caption, headers, live result count, order-number link names.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8 | "Refund failed" + "All orders" panels | ~230px for one urgent order and a "25 from 6 stores" count with six store tiles. The store tiles do the same job as the Store select in the filter row below. Headings are display size ("Refund failed", "All orders"). | Make the urgent order a single row (`flex items-center gap-4 rounded-[14px] bg-night-ink text-white p-4`, photo `size-14`, facts inline, "Open order" at the end): ~90px. Drop the "All orders" panel; keep the count in the filter row and the Store select (with logos, F4). Saves ~250px. |
| F2 | P2 | H7 | Filter row, table, pagination | No search by order number or customer, no sorting by date or total, no date range, no export; "Next" with no page numbers or "Previous"; 10 rows per page. | Search field first in the filter row (`type="search"`, "Order number or customer"); `<th aria-sort>` buttons on Date and Total; a date-range select; 25 rows per page; pagination with numbers (`<nav aria-label>` + `aria-current="page"`); "Export CSV" line button at the row's end. Share the fix with vendor `orders.md` F2. |
| F3 | P3 | H4, Sentence Case/type scale | "25 orders" and panel headings | The count beside the filters is display-size; the two panel h2s are as large as the page h1. | Count `text-sm text-dusk-ink tabular-nums`; h2 `text-xl`. Same as vendor `orders.md` F4. |
| F4 | P2 | R2, H6 | Store column, store picker | Stores shown as two-letter tiles: Byte Bazaar "BB", Copper Kettle "CK"; with more stores, CK also matches Corner Kiln (see `stores.md` F1). | Use the store logo / cover thumbnail (`size-6 rounded-[4px] object-cover` in the table, `size-12` in the picker), initials only as a fallback. |
| F5 | P3 | H4 | Order number style | Night Ink text on desktop; cobalt link on phone cards and on the vendor Overview. | One `OrderLink` component: `text-awning-cobalt font-semibold hover:underline` everywhere. |
| F6 | P3 | Two Layers, DESIGN.md (no identical bordered cards) | Containers | Awning Mist panel, Night Ink panel, white card with grey header band. | Shared `DataTable` frame (pavement, 2px Night Ink top rule, no header fill) as in vendor `orders.md` F3. |
| F7 | P3 | H6, WCAG 1.4.10 | 500px store tiles | The six-tile row runs off the screen edge ("Moss & Mortar" cut) with no visible scroll cue. | `flex overflow-x-auto snap-x gap-3 pe-4 [mask-image:linear-gradient(to_left,transparent,black_24px)]` (mirror with `rtl:` for the mask), or drop the row (F1). |
| F8 | P2 | H1 | Status pills | "Not started" on a paid order (needs the store) and on a cancelled order (needs nothing) look the same. For an operator scanning 25+ orders, what needs follow-up doesn't stand out. | Add a `tone` to the shared `StatusPill`: attention (`bg-marigold/25 border-marigold-deep`) only when the state needs someone (paid + not started for >48h, refund failed, payment failed), ended states muted. Same fix as vendor `overview.md` F4. |
| F9 | P3 | H10 | Table | No hint of what the three columns mean together. | A small "How order states work" disclosure (`<details>`) above the table, or a tooltip on each column header. |

## Arabic / RTL
- Mirrors correctly: urgent panel and store picker swap, filters start at the right with chevrons at the inline end, table columns read right to left, amounts "94.80 US$" ✓, plural forms («قطعة واحدة», «قطعتان», «4 قطع») ✓, Lalezar headings ✓.
- **Numeric dates** («2026/12/13») vs "Dec 13, 2026" in English; use the medium date style (see `alerts.md`).
- Customer cell: the Latin name aligns left and the Arabic item count right inside the same cell, so they don't line up. Wrap the name in `<bdi>` inside a block with `text-start` rather than giving the block `dir="auto"`.
- No overflow at 1440px.

## Mobile (500px)
- "Filters" button folds the four selects ✓; each order becomes a card with photo, number, date, total, store, customer and three labelled pills ✓ (~145px each).
- The urgent panel (~250px) and store picker (~200px) come first; the first order starts ~620px down. F1 fixes it.
- Shell: see `overview.md` S3/S4.

## Admin vs vendor Orders
- Same filters, pills and card layout ✓. Admin adds the Store column and store filter ✓.
- Vendor shows "Next to prepare"; admin shows the urgent refund. Same pattern, good.
- Both lack search, sorting and date range (shared fix).
