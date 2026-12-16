# Store details — `/{locale}/admin/stores/{id}`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/admin/stores/3 (and `/ar/admin/stores/3`) · store: Copper Kettle (active) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (record page) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: "Suspend store" was **not** pressed, because it was not possible to tell from the page whether it opens a confirmation or suspends at once; its confirm step is therefore not verified. Only an active store was checked; the review state of a pending store (approve / reject) was not opened.

**Shell:** top bar, side navigation and page header as in `overview.md` (S1–S7 apply). Here the page header is a record header: "Back to stores", a 52px store monogram tile, the store name at display size, "Approved on Nov 9, 2026", and an "Active" pill at the far end. S5 was seen here too: before hydration the EN/عربي links pointed to the site homes.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Status pill, "Copper Kettle is open / Shoppers can visit and buy.", status history with who and when ✓ |
| H2 Match system / real world | 3 | Plain, honest copy ("No logo yet. Shoppers see CK"; "Only the number is shown here, never the emails") |
| H3 User control and freedom | 3 | Back link, View store, See orders / See payouts filtered to this store ✓ |
| H4 Consistency and standards | 2 | Awning Mist status panel, white bordered cards, pavement stat tiles, Night Ink none: a fourth layout recipe; the store name is repeated three times (F4) |
| H5 Error prevention | 2 | "Suspend store" is a correct Error Brick line button, but sits 12px under "View store" in the same column, and its confirmation could not be verified (F3) |
| H6 Recognition rather than recall | 3 | Live preview of the storefront with product photos ✓; the header shows initials, not the store's picture (F2) |
| H7 Flexibility and efficiency | 2 | Counts (14 products, 11 orders) aren't links; no recent orders, products, alerts or commission for this store on the page (F5) |
| H8 Aesthetic and minimalist design | 2 | Large empty areas in the status panel and the status-history card (F1) |
| H10 Help and documentation | 3 | Helpful sublines; nothing explains what "Suspend" does to open orders and balances (F3) |
| H9 | n/a | No errors seen |
| **Total** | **23/36 (64%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Regions with headings, `<dl>` for details and balances, status as icon + text ✓; the preview region holds only the store name for AT (fine), the CK tile isn't hidden (F7) |
| Performance | 3 | Three product photos in the preview; fast |
| Theming | 3 | Store layer only inside the preview (Two Layers ✓), Error Brick only on Suspend ✓; Awning Mist panel and nested stat tiles drift (F4) |
| Responsive | 3 | Clean single column at 500px; balance tiles stack into three 65px rows (F6) |
| Implementation integrity | 3 | Coherent; details list spreads label and value ~800px apart (F8) |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the "Copper Kettle is open" panel has ~190px of empty mist between its sentence and buttons; "Status history" is a ~320px card holding one 40px entry; the details list puts labels and values ~800px apart across an empty middle |
| R2 – photos on product and store cards | **Partial** – the shopper preview shows real product photos in the store's own front ✓; the page header shows only a "CK" monogram, and the store-details "Logo" row says there is no picture |

## Verdict
The best idea in the admin area: "What shoppers will see" renders the store's actual open front (its colour, Big Shoulders face, product photos) inside a platform page, which is exactly how DESIGN.md wants the store layer used in Operate mode. The rest is a calm record page, but it is padded: half the containers are empty and the operator gets only totals, not the store's recent orders, products or alerts, so most real questions still need another page.

## What works
- Live storefront preview with product photos: R2 and the Two Layers Rule done right.
- Status block states the consequence in words ("Shoppers can visit and buy.") and puts the two actions beside it; Suspend in Error Brick (destructive colour, line style) ✓.
- Privacy-aware copy: subscribers are counted, emails never shown, and the page says so.
- "See orders" / "See payouts" open the lists already filtered to this store ✓.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | Status panel and "Status history" | The status panel is stretched to the preview's height (~350px) and leaves ~190px empty; "Status history" is sized to match "Balance and activity" (~320px) and holds one 40px line. Together ~450px of empty area on a two-screen page. | Don't stretch side panels: `items-start` on the grid (instead of the default stretch). Put the status block in the page header row (status pill + "Shoppers can visit and buy." + actions at the inline end, `flex flex-wrap items-center gap-3`), and show the history as a compact timeline under the details (`ol` with `border-s-2 border-kerb-line ps-4`, one line per event). |
| F2 | P2 | R2, H6 | Record header | The header identifies the store by a "CK" tile only, though its products have photos and the preview is right below. | Show the logo if set, else a small crop of the cover/front (`size-14 rounded-[8px] object-cover`); keep the CK tile only as a last fallback. |
| F3 | P1 | H5, Error Brick | "Suspend store" | A business-stopping action sits directly under "View store" in the same column, the same size, 12px apart. Nothing on the page says what suspension does (are open orders cancelled? are payouts held?). Whether it asks for confirmation could not be verified. | Separate it: put "Suspend store" in a "Danger zone" row at the end of the page (`mt-8 border-t border-kerb-line pt-4`), with a one-line consequence ("Shoppers can't visit or buy. Open orders stay open; payouts pause."). Press opens a dialog that names the store, asks for a reason (required `<textarea>`), and has an Error Brick filled confirm "Suspend Copper Kettle" + "Cancel" (focus on Cancel). |
| F4 | P2 | H4, DESIGN.md (no identical bordered cards; Awning Mist only on the awning) | Containers | White bordered 20px cards, an Awning Mist panel, and pavement stat tiles inside a white card: nested cards and a fourth recipe. The store name is the h1, a preview, a heading "Copper Kettle is open" and again in "Store name". | Use pavement sections with a 2px Night Ink top rule; stat tiles as one `grid grid-cols-3 divide-x divide-kerb-line rtl:divide-x-reverse` strip; drop the "Store name" row (it's the h1). |
| F5 | P2 | H7, mode-operate | "Balance and activity" | Totals only: 14 products, 11 orders, 37 subscribers, three balances. No commission earned from this store, no last 5 orders, no product list, no open alerts for it. The counts aren't links. | Add tabs or sections: "Recent orders" (5 rows with product thumbnail, number, total, status), "Products" (thumbnail grid of 8 with "See all 14"), "Alerts" (count + link). Make each count a link (`/admin/orders?store=…`). Add "Commission (gross)" beside the balances. |
| F6 | P3 | R1 | 500px balances | Available / Pending / Paid out stack as three ~65px tiles. | Keep them in one row on phones: `grid grid-cols-3 gap-2 text-sm`, amounts `text-base font-bold tabular-nums`. |
| F7 | P3 | WCAG 1.1.1 | Monogram tile | "CK" is read before the heading. | `aria-hidden="true"` on the tile. |
| F8 | P2 | R1, H6 | "Store details" list | Label at the start, value at the far end, ~800px apart at 1440; the eye has to travel across empty space for each row. | `grid grid-cols-[10rem_1fr] gap-x-6 gap-y-3` so the value sits next to its label; make the web address a link to the live storefront and the owner a link to their user record. |
| F9 | P3 | Own Type | Page h1 | The store name in the h1 is in the platform display face (correct for platform chrome), but it competes with the preview's store face directly below. | Fine per Operate rules; reduce the h1 to the dashboard title step (see `overview.md` S2) so the preview stays the visual subject. |

## Arabic / RTL
- Mirrors correctly: back arrow points right, header tile at the inline start, status pill at the inline end, preview's product order reversed, Lalezar + Anybody mixed heading «متجر Copper Kettle مفتوح» ✓; money as "‏20.00 US$" ✓.
- **Numeric dates again:** «تمت الموافقة في 2026/11/09» and «09/11/2026، 9:00 ص». Use the medium date style (see `alerts.md`).
- The vendor's English description sits at the left (inline end) under a right-aligned heading because it has `dir="auto"`. Correct for its own direction, but it jumps sides; add `text-start` on a wrapper with `dir="auto"` *and* keep it in a block so it aligns with its heading, or show it under the store name in the header.
- No overflow at 1440px.

## Mobile (500px)
- Single column: header, preview (~280px), status panel (~180px, no empty space at this width), details, history, balances ✓; ~2,100px tall.
- "View store" and "Suspend store" become two full-width pills stacked 12px apart: an easy mis-tap on a destructive action (F3).
- Shell: see `overview.md` S3/S4.
