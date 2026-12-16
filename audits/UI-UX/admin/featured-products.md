# Featured products — `/{locale}/admin/featured`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/admin/featured (and `/ar/admin/featured`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (review queue + curated list) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: no Approve, Reject or Remove was pressed and the "Feature any product" search was not run, so their confirmations, results and error states are unverified.

**Shell:** top bar, side navigation and page header as in `overview.md` (S1–S7 apply); "Featured products" is the current nav item.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | "Next to decide", "3 more waiting", "8 products, newest first", nominated / since dates ✓; no sign of how many slots the home page shows (F3) |
| H2 Match system / real world | 3 | "Nominated by sellers", "Featured now", "Prices are before tax" — clear ✓ |
| H3 User control and freedom | 2 | Reject and Remove have no visible undo; unverified whether they confirm (F4) |
| H4 Consistency and standards | 3 | One marigold Approve (the head of the queue), line buttons elsewhere — Market Light respected ✓; search differs from other admin searches (F5) |
| H5 Error prevention | 2 | Nothing warns when a store already has several featured items (Copper Kettle and Moss & Mortar have 2 of 8 each) (F2) |
| H6 Recognition rather than recall | 3 | Every product shows its photo, price and store ✓ |
| H7 Flexibility and efficiency | 2 | No reorder, no end date, manual featuring buried at the bottom (F3, F5) |
| H8 Aesthetic and minimalist design | 2 | "Next to decide" panel half empty; boxed product cards (F1, F6) |
| H10 Help and documentation | 3 | Lede says where these appear ✓ |
| H9 | n/a | No errors triggered |
| **Total** | **23/36 (64%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Buttons named with the product ("Approve Bud vase", "Remove Merino hoodie") ✓, image alt = product name ✓; store monograms read before the store name; 12 empty `role="alert"` regions (F10); English names in the Arabic page may lack `lang="en"` (F9) |
| Performance | 3 | 12 product photos; sized thumbnails |
| Theming | 2 | Night Ink decision panel + white list card + white bordered product cards + Awning Mist search panel; display h1 (F6, F8) |
| Responsive | 3 | Queue stacks, featured grid goes to 2 columns at 500px ✓; ~3,500px page with ~200px blank band at the end (F11) |
| Implementation integrity | 3 | Arabic money and medium dates correct ✓ |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – at 1440 the "Next to decide" panel stretches to the 3-item list beside it, leaving ~230px of empty Night Ink under the buttons; the 8 featured cards take ~620px where a thumbnail list would take ~400px; ~200px of blank pavement after the last panel on phone |
| R2 – photos on product and store cards | **Pass** for products – every nominated and featured product shows its photo ✓. Store tags are monogram tiles (CK, BB, NK…) rather than the store's logo/photo (F7) |

## Verdict
The best-shaped admin page for R2: it is a picture-led queue with one clear action at its head, and the Arabic page formats money and dates correctly. What it lacks is decision support and control: the admin approves without seeing stock, sales or how many items that store already has on the home page, can't order or time-limit what's featured, and has to scroll to the bottom to feature something by hand.

## What works
- Queue pattern: one item "Next to decide" with the marigold Approve, the rest with line buttons — the Market Light rule done right.
- Product photos everywhere; prices shown "before tax" as stated.
- Oldest nomination first (Dec 9, then 10, 11, 12) — fair FIFO order ✓.
- Every action button names its product for screen readers.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8 | "Next to decide" panel | The grid stretches the panel to the height of the 3-item list; the content uses the top half and ~230px of Night Ink is empty. | `items-start` on the two-column grid; better, fill the space with decision facts (F2) so the panel earns its height. |
| F2 | P2 | H5, H7 | Nomination details | No stock, recent sales, category or rating, and no warning that the store already has 2 featured items. Only the head item has a description. | Add a facts row under the price: `In stock 14 · Sold 32 in 30 days · Home and kitchen` as separate `<dl>` items (no middle dots, per DESIGN), and a line "Copper Kettle already has 2 of 8 featured" in `text-[#b54708]` when ≥2. |
| F3 | P2 | H1, H7 | "Featured now" | Order is fixed "newest first"; no way to pin or reorder, no end date, and no indication of how many the home page actually shows. | Show "Home shows the first 8" above the list; add Move up / Move down buttons (or keyboard-accessible drag) and an optional "Until" date per item; persist an explicit `position`. |
| F4 | P1 | H3, H5 | Reject / Remove | Not pressed, so unverified; nothing on the page suggests an undo, and a reject sends nothing visible to the seller. | Remove: act at once with an Undo toast (`role="status"`, 8s). Reject: small dialog with an optional reason sent to the seller; focus returns to the next item in the queue. |
| F5 | P2 | H7, H4 | "Feature any product" | The manual picker sits at the very bottom (after ~1,400px), on an Awning Mist panel, with a separate "Search" button unlike Stores' live search. | Put a line button "Feature a product" in the page header; open a dialog with the shared `AdminSearch` (live, `ps-10`, icon `start-3`) and results as rows with 48px product photo thumbnails, price and store. |
| F6 | P3 | DESIGN.md (product card is not boxed; no identical bordered cards), R1 | Featured cards | Eight identical white bordered boxes with a separator line and a Remove pill — neither the shop's product card nor a dense operator list. | For an operator, use a list: `grid grid-cols-[48px_1fr_auto_auto] items-center gap-3` rows (photo `size-12 rounded-lg object-cover`, name + price, store, Since + Remove). Keeps the photos (R2) and halves the height (R1). |
| F7 | P3 | R2, H6 | Store tags | Store shown as coloured monogram tile + name; Moss & Mortar and others repeat across the page. | Use the store's logo or cover thumbnail (`size-6 rounded-[6px] object-cover`, `alt=""`) before the name; fall back to the store's category line icon per DESIGN's store tag. |
| F8 | P3 | Shell S2, Own Type | Headings | Display-size h1 (~70px), display-size "Bud vase" and section titles; on phone the h1 wraps to two lines. | `text-2xl` h1; product name in the panel at `text-xl font-semibold`. |
| F9 | P3 | Equal Languages, WCAG 3.1.2 | Arabic page | Product names, the description and alt text stay English, shown in the Latin display face inside the Arabic layout. | Show `name_ar`/`description_ar` when the seller provided them; otherwise wrap English text in `<span lang="en" dir="ltr">` so screen readers switch voice. |
| F10 | P3 | WCAG 4.1.3 | Live regions | Every item carries its own empty `role="alert"` (12 on the page). | One page-level `aria-live="polite"` status that announces "Bud vase approved" etc. |
| F11 | P3 | R1, Responsive | Phone | Approve/Reject drop below each waiting item (fine), but the page ends with ~200px of empty pavement after the search panel. | Remove the `min-h-screen`/bottom padding on the main column below `md` (`pb-8`). |

## Arabic / RTL
- Mirrors correctly: decision panel on the right, waiting list on the left, image/text order flipped, buttons in reading order ✓.
- Money "‏22.00 US$" ✓; dates «9 ديسمبر» in the medium style ✓ — this page and Overview do it right; the other admin pages use numeric dates.
- «3 منتجات أخرى بالانتظار», «8 منتجات، الأحدث أولًا» — correct plurals ✓.
- Product names stay English (F9). No overflow at 1440px.

## Mobile (500px)
- Order: title (2 lines), decision panel, waiting list with buttons under each item, featured grid in 2 columns, search panel. ~3,500px.
- Product cards at ~220px wide keep a readable name and price ✓; Remove pill full-size ✓.
- Shell: see `overview.md` S3/S4.
