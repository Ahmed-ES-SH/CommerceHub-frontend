# Stores — `/{locale}/admin/stores`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/admin/stores (and `/ar/admin/stores`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (review queue + table) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: filters and search were not used; no store was reviewed, approved, rejected or suspended.

**Shell:** top bar, side navigation and page header as in `overview.md` (S1–S7 apply); "Stores" is the current nav item.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Queue count, "First time" vs "Sent again after a rejection", status pills with counts on the filters ✓ |
| H2 Match system / real world | 3 | Plain words: "Waiting for review", "Sent again", "Approved Oct 31, 2026" |
| H3 User control and freedom | 3 | Status filters are links (shareable, Back works) ✓ |
| H4 Consistency and standards | 2 | Table in a white card with a grey header band (like vendor Orders, unlike vendor Products); pending cards and table rows show the same stores in two unrelated ways (F3) |
| H6 Recognition rather than recall | 2 | Every row is a two-letter monogram with no photo or logo; four pairs share initials (BB, CK, LL, PP) (F1) |
| H7 Flexibility and efficiency | 2 | No sorting, no sales / products / orders columns, no row actions; search present ✓ (F4) |
| H8 Aesthetic and minimalist design | 2 | Pending cards ~320px each with huge drawn fronts; empty band between Status and Last change (F2, F5) |
| H10 Help and documentation | 3 | "Oldest first" and resubmission context explain the queue |
| H5, H9 | n/a | No inputs that change data on this page; no error states seen |
| **Total** | **20/32 (63%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Real `<table>` with caption and headers, labelled search, filters as a labelled nav, "Review store Loom & Ladder" names the store ✓; status = icon + text ✓; monogram tiles not hidden from AT (read as "BB") (F8) |
| Performance | 3 | No images to load at all (which is the R2 problem) |
| Theming | 3 | Platform layer, one marigold action in the queue ✓; display-size h2 with a marigold digit, white card + grey header band drift (F3, F6) |
| Responsive | 3 | Filters become a "Status: All" select and rows become stacked items at 500px ✓; page ~3,500px; the filter row overflows the card edge at 1440 (F7) |
| Implementation integrity | 2 | Search placeholder overlaps its icon in Arabic (physical padding) and is clipped in English; last filter pill runs past the card (F7, RTL) |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the table itself is reasonably dense, but the two pending cards take ~390px of the first screen for two stores, and the table leaves a ~250px empty band between Status and Last change at 1440 |
| R2 – photos on product and store cards | **Fail** – no store in the table has a photo or logo: only a coloured two-letter tile, and 8 of 12 tiles share initials with another store. The pending cards are drawn fronts with no photo either |

## Verdict
A tidy store directory with a working review queue at the top, and the drawn "Opening soon" fronts give it CommerceHub character. But as a tool for running 12 (or 1,200) stores it is thin: one identity cue (initials), four columns, no numbers. For Alex there's nothing to sort by and nothing to act on without opening each store. It reads more like a clean template table than an operator's console.

## What works
- The review queue: oldest first, owner, sent date, and a clear "First time" vs "Sent again after a rejection" tag; one marigold "Review store" for the oldest, line buttons for the rest (Market Light ✓). The button names include the store ✓.
- Search by store, web address or owner, plus status filter pills with counts, as links.
- Status pills carry icon + text; Suspended uses Error Brick with text ✓ (meaning never by colour alone).
- At 500px the filters fold into one select and the table becomes stacked items with no sideways scroll.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R2, H6 | Table "Store" column | A 40px tile with the store's initials in its colour is the only visual. Bolt & Button / Byte Bazaar are both "BB", Copper Kettle / Corner Kiln "CK", Little Lantern / Loom & Ladder "LL" (both teal), Paper & Pine / Petal and Pumice "PP". The operator can't recognise a store at a glance. | Show the store's logo or cover photo: `<Image src={store.logo ?? store.cover} width={48} height={48} alt="" className="size-12 rounded-[8px] object-cover bg-[var(--tint)]" />`. Fall back to the mini shopfront (fascia strip in `c` over `tint`) only when the store has no picture. Keep the name as the link. |
| F2 | P2 | R1, H8 | "Waiting for review" cards | Each card is ~320px tall (~475px on phone): a 140px drawn front, name, description, owner, date, tag, button. Two stores use the whole first screen. | Keep a mini front as a 96×64 thumbnail at the row start and lay the facts out in a row: `grid grid-cols-[96px_1fr_auto] items-center gap-4 rounded-[14px] bg-white p-4`; button at the end. ~100px per store; 5 pending stores fit above the fold. |
| F3 | P2 | H4, DESIGN.md (no identical bordered cards) | Page containers | Night Ink panel holding white cards, then a white card holding a table with a grey header band. Vendor Products uses a pavement table with a 2px Night Ink rule. Three treatments across two lists of the same thing. | Use the shared `DataTable` frame (see vendor `orders.md` F3): pavement ground, `border-t-2 border-night-ink`, no header fill, `thead th` in `text-sm font-semibold text-dusk-ink`. Put the queue rows in the same frame with a "Waiting for review" group heading. |
| F4 | P2 | H7 | Table columns and actions | Only Store, Owner, Status, Last change. No sales, orders, products, commission or open alerts per store; no sorting; no row action (e.g. "Suspend" for an active store). 12 rows have no pagination (fine now, not at scale). | Add `Products`, `Orders (30d)`, `Sales (30d)` (end-aligned `tabular-nums`) and an alerts count; make headers sortable (`<th aria-sort>` with a button); add a row menu (`…`) with "Open store", "View storefront", "Suspend" (Error Brick, opens a confirm). Paginate at 25 with a "Showing 1–12 of 12" line. |
| F5 | P2 | R1 | Table layout at 1440 | "Last change" is pushed to the far end, leaving ~250px of empty space between Status and the dates. | Give columns real widths: `table-fixed` with `w-[34%]` Store, `w-[20%]` Owner, `w-[16%]` Status, and fill the freed space with F4's numbers. |
| F6 | P3 | Sentence Case / type scale, Market Light | "2 Waiting for review" heading | Display-size h2 (~70px, as big as the h1) with the count in marigold. Marigold is for the one action, not a number. | Heading `text-2xl font-display`; count as a Night Ink pill (`rounded-full bg-night-ink px-2.5 text-white text-sm tabular-nums`). |
| F7 | P2 | Implementation, WCAG 1.4.10 | Search + filter row | At 1440 the last pill ("Rejected 1") runs past the card's inner edge, and the search placeholder is clipped ("…web address or owne"). | `flex flex-wrap items-center gap-3` on the row, search `min-w-[18rem] flex-1`, pills `flex flex-wrap gap-2`; shorter placeholder "Store, address or owner". |
| F8 | P3 | WCAG 1.1.1 | Monogram tiles | Read out as "BB", "CK" before each name. | `aria-hidden="true"` on the tile (or the photo, `alt=""`), since the name follows. |
| F9 | P3 | H2 | Web address column text | "/s/bolt-and-button" under each name is a path, not a link; the operator can't open the live storefront from here. | Make it a link: `<Link href={`/${locale}/s/${slug}`} target="_blank" className="text-sm text-awning-cobalt underline-offset-2 hover:underline">` with "opens in a new tab" in its accessible name. |

## Arabic / RTL
- Mirrors correctly: queue cards start at the right with the oldest first, table columns read right to left, dates at the inline end, status pills and icons ✓; Lalezar headings, Readex Pro text ✓; store names and owners stay Latin ✓.
- **Search placeholder runs under the icon (P2, logical properties):** the icon is at the inline start, but the input's start padding isn't mirrored, so the first word «ابحث» is hidden under the magnifier ("🔍باسم المتجر…"). Use `ps-10` on the input and `start-3` on the icon instead of `pl-10`/`left-3`.
- **Dates are numeric** ("2026/10/31", "10/12/2026، 9:05 ص") while English shows "Oct 31, 2026" and the admin Overview shows «10 ديسمبر». Use one formatter with `dateStyle: "medium"` and `numberingSystem: "latn"` (see `alerts.md`).
- Vendor descriptions are English inside Arabic cards; add `dir="auto"`.
- No overflow at 1440px; the filter row fits in Arabic.

## Mobile (500px)
- Filters fold into a "Status: All" select ✓; rows become stacked items (tile, name, path, owner, status, date) ✓, ~115px each, so 12 stores take ~1,400px.
- The two pending cards come first at ~475px each: the table starts ~1,250px down. F2 fixes most of it.
- Shell: see `overview.md` S3/S4.
