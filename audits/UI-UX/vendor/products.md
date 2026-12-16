# Products — `/{locale}/vendor/products`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/products (and `/ar/vendor/products`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (table) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: opened the "More actions" menu on one row and closed it with Esc. "Adjust stock", Archive and Delete were not pressed; the search was not used.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Counts on every filter pill, "Showing 1 to 10 of 16", low-stock warnings in the row |
| H2 Match system / real world | 2 | "Home page" column speaks platform jargon: "Not nominated", "Not chosen", "Waiting for approval"; "Low stock and 1 more" doesn't say 1 more what (F3) |
| H3 User control and freedom | 3 | Filters are links (shareable, Back works); Archive sits before Delete in the menu, with a separator |
| H4 Consistency and standards | 2 | Summary cards and filter pills count different things (Low in stock / Sold out have no filter; Archived has no card) (F2); "Not nominated" is plain text but "Not chosen" is a pill |
| H5 Error prevention | 3 | Delete is last and separated; confirmation step not verified |
| H6 Recognition rather than recall | 4 | Product photo, name and description in every row; variant stock called out ("Rust: 2 left") |
| H7 Flexibility and efficiency | 2 | No column sorting, no bulk select (archive / feature several), 10 rows a page with Next only (F4, F5) |
| H8 Aesthetic and minimalist design | 2 | Four tall summary cards with decorative icon circles, Category wrapping to two lines, wide empty gap before the actions (F1, F6) |
| H9 Error recovery | n/a | No error or empty state seen (search not run) |
| H10 Help and documentation | 2 | Nothing explains what "Home page: Featured / nominated / approval" means for the seller |
| **Total** | **23/36 (64%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Table with caption, row buttons named with the product ("Adjust stock for Speckled stoneware mug"), real `menu` / `menuitem`, labelled search; column headers not sortable; summary cards are a labelled list ✓ |
| Performance | 3 | Ten small thumbnails; renders quickly |
| Theming | 3 | Platform layer, pill filters, line buttons ✓; icon-in-circle stat cards and white bordered cards are the generic SaaS pattern DESIGN.md rejects (F1) |
| Responsive | 2 | Rows turn into cards with photos ✓, but the four summary cards stack to ~460px and the first product starts ~880px down at 500px (F7) |
| Implementation integrity | 3 | Consistent with the seller shell; small drifts |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** on desktop (title + 112px stat cards before the table; Category wraps while the actions column has a ~90px empty gap). **Fail** at 500px: four stacked stat cards push the first product below the first screen |
| R2 – photos on product and store cards | **Pass** – every row and every phone card shows the product photo (56px); icons are used only for statuses and the stat cards (simple items) |

## Verdict
The best seller page so far for R2: a real product list with photos, names, short descriptions, stock and state, and named row actions. It reads as a capable tool, not as CommerceHub in particular, and it loses a power user on the basics (sort, bulk, page size). The stat-card row is the weakest part: it repeats the filters in a heavier form and is the only reason the page fails R1 on phones.

## What works
- Rows lead with a 56px product photo, then the name (link to edit) and a one-line description; price and stock are tabular. Exactly what R2 asks for in a dashboard.
- Stock warnings live in the row: "5 ⚠ Low stock", "9 ⚠ Rust: 2 left". The seller sees the variant that needs restocking without opening the product.
- Accessible names include the product ("More actions for Speckled stoneware mug"), the menu is a proper `menu`, and filters are links with counts.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8, DESIGN.md (no identical bordered cards) | Stat cards "On sale / Low in stock / Sold out / Drafts" | Four 112px cards, each a label, a number and a decorative icon in a grey circle. The icons add nothing the label doesn't say, and the row is a template pattern. | Replace with one compact strip: `<dl className="flex flex-wrap gap-x-8 gap-y-2 rounded-full bg-white px-6 py-3">` with each item `<div className="flex items-baseline gap-2"><dt className="text-sm text-dusk-ink">…</dt><dd className="font-display text-xl tabular-nums">…</dd></div>`. Drop the icon circles. Height ~52px. |
| F2 | P2 | H4, H7 | Stat cards vs filter pills | Cards count On sale / Low in stock / Sold out / Drafts; pills filter All / Active / Draft / Archived. "Low in stock" and "Sold out", the two numbers a seller acts on, can't be filtered, and the cards aren't clickable. | Merge them: one pill row `All 16 · Active 14 · Low stock 4 · Sold out 1 · Draft 1 · Archived 1`, each a `<Link href="?status=…">`, with `aria-current="page"` on the selected one and Error Brick text only on "Sold out" when > 0. Remove the cards (F1). |
| F3 | P2 | H2 | "Home page" column and "and 1 more" | "Not nominated", "Not chosen" and "Waiting for approval" are platform workflow words; a seller can't tell the difference between the first two. "Low stock and 1 more" means another variant is low, but doesn't say so. | Rename the column "Featured on CommerceHub" and use three states: "Featured", "Requested" (clock), "Not featured" (plain text, no pill). Show a short `title`/tooltip or a help link on the header. Change "and 1 more" to "+1 option low" (both message files), linking to the product's variants. |
| F4 | P2 | H7 | Table headers | No sorting: the seller can't sort by stock (to restock) or by price. | Make Product, Price, Available and Status headers `<button>`s inside `<th aria-sort>`, driving `?sort=stock&dir=asc`; show a small chevron after the label (`ms-1 size-3`), mirrored automatically by `rtl:rotate-180` only where it points sideways. |
| F5 | P2 | H7 | Table, pagination | No row selection for bulk actions (archive several, request featuring), 10 rows per page, and pagination is "Next" only (no previous, no page numbers, no page size). | Add a checkbox column (`<input type="checkbox" aria-label={`Select ${name}`}>`) and a sticky bulk bar (`fixed inset-x-0 bottom-4 mx-auto w-fit rounded-full bg-night-ink text-white px-4 h-12`) with Archive / Feature. Default to 25 rows; pagination shows Previous, page numbers and "Rows: 25/50". |
| F6 | P3 | R1, H8 | Category column / actions column | "Mugs and cups", "Bowls and plates" wrap to two lines (each row grows to ~85px) while ~90px sits empty between "Home page" and "Adjust stock". | Give Category `whitespace-nowrap` and the actions cell `w-px whitespace-nowrap`; set the table to `table-auto` so the description column absorbs the slack. Rows drop to ~68px; 3–4 more rows fit above the fold. |
| F7 | P1 | R1 | 500px layout | Title, full-width "Add product", four stacked stat cards (~460px) and the filter pills come first; the first product starts at ~880px on a 900px screen. | With F1 the strip wraps to two short lines (~80px). Also make the filter pills one horizontal scroller on phones (`flex overflow-x-auto snap-x gap-2 -mx-4 px-4`) and move "Add product" into the page header row as a 44px pill. |
| F8 | P3 | H8 | Row description | Descriptions truncate at ~30 characters with an ellipsis ("A wheel-thrown mug in a speckled oa…"), so they rarely help. | Either drop the description in the table (it lives on the edit page) and show the SKU or variants count instead, or allow two lines: `line-clamp-2 max-w-[38ch]`. |

## Arabic / RTL
- Mirrors correctly: side nav on the right, stat cards and filter pills start from the right, search moves to the left, table columns start with the photo on the right, "عدّل المخزون" and "…" at the inline end ✓. Prices read "26.00 US$" correctly here ✓ (unlike the Overview's balance cards). Western digits ✓. No tracking on Arabic ✓.
- **English descriptions inherit RTL and are cut at the wrong end:** "A wheel-thrown mug in a speckled oat glaze" shows as "… wheel-thrown mug in a speckled oat" with the "A" dropped and the ellipsis on the left. Put `dir="auto"` (or `<bdi>`) on the name and description elements so vendor text keeps its own direction and truncates at its own end.
- Variant stock reads "Rust: المتبقي 2": wrap the option name in `<bdi>` so the colon stays with "Rust".
- Category wraps to two lines in Arabic too (F6).

## Mobile (500px)
- Rows become cards: photo at the start, name, price, "N available", status pill, "Home page: …" and an "Adjust stock" line button, with the "…" menu at the end ✓.
- The stat cards stack (F7), the filter pills fit on one line at 500px but would wrap below ~420px (not verified at 390px).
- "Adjust stock" sits under the details on its own line in every card, adding ~50px per product; place it beside the status pill (`flex items-center justify-between`).
