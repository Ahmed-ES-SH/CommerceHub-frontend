# Orders — `/{locale}/vendor/orders`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/orders (and `/ar/vendor/orders`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (table) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: filters were not changed, nothing was opened except the page itself.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | "Next to prepare" names the one order to act on; delivery counts; "11 orders" beside the filters |
| H2 Match system / real world | 3 | Three separate dimensions (order / payment / delivery) are named clearly in both languages |
| H3 User control and freedom | 3 | Three independent filters; Back works between list and order |
| H4 Consistency and standards | 2 | This table sits in a white card with a grey header band, the Products table sits on pavement; order numbers are cobalt links on Overview and phones but plain Night Ink here; filters are selects here, pills on Products (F3) |
| H6 Recognition rather than recall | 3 | Product photo, order number and date in the first column; status pills with icons |
| H7 Flexibility and efficiency | 2 | No search (order number, customer), no sorting, no date range, no export, no bulk "mark as shipped"; 11 orders split 10 + 1 (F2) |
| H8 Aesthetic and minimalist design | 3 | Clear structure; the two top panels are tall for what they hold (F1) |
| H10 Help and documentation | 2 | Nothing explains how payment and delivery states interact (why "Cancelled" + "Not started") |
| H5, H9 | n/a | Read-only list, no inputs or errors |
| **Total** | **21/32 (66%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Real table with headers, labelled filter selects, status = icon + text; the row link's name starts with the photo's alt ("Speckled stoneware mug CH-000123 Dec 12") rather than the order number (F5) |
| Performance | 3 | Ten thumbnails; quick |
| Theming | 3 | Platform layer only; Awning Mist and Night Ink panels with icon circles drift towards template dashboard (F1) |
| Responsive | 3 | Filters collapse to one "Filters" button and rows to cards with photos at 500px ✓; top panels take ~620px (F6) |
| Implementation integrity | 3 | Solid; style drift between list pages (F3) |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the table is dense, but the two top panels are ~235px tall: "Next to prepare" floats a 60px photo in a large mist panel, and "Confirmed orders" has a ~60px empty band under its heading. At 500px the panels push the list ~620px down |
| R2 – photos on product and store cards | **Pass** – a product photo on every row, on the phone cards and on "Next to prepare"; icons only for statuses |

## Verdict
A good working orders list that leads with the one thing to do ("Next to prepare" with a marigold "Open order"). It reads as a solid generic commerce tool with CommerceHub type and colour. It falls short for Alex, who can't search for an order number or a customer, sort, or act on several orders at once.

## What works
- "Next to prepare": order number, customer and city, item count, total and date, product photo and one marigold "Open order". The right first thing on an orders page (Market Light ✓).
- Three status dimensions in separate columns and filters, each pill with its own icon (clock, check, truck), never colour only.
- Phone layout: filters fold into one "Filters" button; each order card keeps its photo, number, date, total, customer and the three labelled pills.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8, DESIGN.md (no decorative icon tiles) | "Next to prepare" and "Confirmed orders" panels | Each panel is ~235px tall. In the first, a 60px photo floats beside the text with a large empty mist area; in the second, a ~60px empty band separates the heading from four icon-in-circle counts. | Make "Next to prepare" a row: `flex items-center gap-4 rounded-[14px] bg-white p-4`, photo `size-16 rounded-[8px] object-cover`, text block, "Open order" at the end. Turn the delivery counts into link pills in the same row of filters (see F3) and drop the icon circles. Together ~90px instead of ~235px. |
| F2 | P2 | H7 | Filters and table | No search by order number or customer name, no column sorting, no date range, no export, no bulk action; 10 per page leaves 1 order alone on page 2. | Add a search field first in the filter row (`type="search"`, "Order number or customer"), make Date/Total sortable (`<th aria-sort>` + button), a date-range select (Last 7 / 30 / 90 days), 25 rows per page, and a checkbox column with a bulk bar ("Mark as shipped", "Export CSV"). |
| F3 | P2 | H4 | Table frame, filter controls, order number style | Orders: table in a white card with a grey header band, three big selects (~70px with labels). Products: table on pavement with a 2px Night Ink top rule, pill filters. Overview: order numbers are cobalt links; here they are Night Ink. | Use one `DataTable` frame for every seller list: pavement ground, 2px Night Ink top rule, no header fill, order/product name as the cobalt link. Use compact select pills (`h-9 rounded-full border-2 border-night-ink px-3 text-sm`) with the label inside ("Payment: All"), all in one row with the search. |
| F4 | P3 | H1, H4 | "11 orders" | The count is set in display type (as big as a section heading) beside the filters. | `text-sm text-dusk-ink tabular-nums` at the row's end; it is metadata. |
| F5 | P3 | WCAG 2.4.4 | Row link in the Order column | The link wraps the photo, number and date, so its name reads "Speckled stoneware mug CH-000123 Dec 12": the product first, the order last. | Give the photo `alt=""` inside the link (the row already shows the items) and set the link's name to the order: `aria-label={`Order ${number}, ${date}`}`. |
| F6 | P2 | R1 | 500px | "Next to prepare" (~240px) and the 2×2 "Confirmed orders" panel (~350px) come before the list; the first order starts ~950px down. | With F1, show "Next to prepare" as a single row and the delivery counts as a horizontally scrolling pill row (`flex overflow-x-auto gap-2`). |
| F7 | P3 | R1, H8 | Page header | Display-size "Orders" + lede (~120px). | See `overview.md` F1 (dashboard title step). |

## Arabic / RTL
- Mirrors correctly: side nav right, panels swap, filters and table start from the right, "11 طلبًا" at the inline end, pills and icons ✓. Totals in the table read "113.04 US$" ✓; Western digits ✓; plural forms are right ("قطعة واحدة", "قطعتان", "5 قطع") ✓.
- **"Next to prepare" line is scrambled:** "Mona Hassan، Alexandria" displays as "Alexandria ،Mona Hassan" and "3 قطع، $113.04 US، طُلب في 12 ديسمبر" shows the amount as "$US 113.04". Wrap the customer name and city each in `<bdi>` and the amount in `<bdi dir="ltr">`, or lay the facts out as separate items (`flex gap-2` with a dot separator in CSS) instead of a joined sentence.
- No overflow at 1440px.

## Mobile (500px)
- Filters collapse behind a "Filters" line button ✓; rows become cards with photo, number (cobalt), date, total, customer and three labelled pills ✓.
- The top panels take ~620px (F6). Cards are ~100px each; the "Order / Payment / Delivery" labels wrap onto two lines. Put the three pills in one horizontally scrolling row or show only the pill that needs action on phones.
