# Balance — `/{locale}/vendor/balance`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/balance (and `/ar/vendor/balance`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (money summary + ledger table) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: filters and pages were not changed, no row was expanded on desktop. There is no payout or withdraw action on this page.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Available and Pending are the first two things; each pending amount shows the day it becomes available; every ledger row says "On hold until…", "Available since…" or "Paid out" |
| H2 Match system / real world | 3 | Plain money words ("What customers paid", "Platform fee", "Your share"); "On hold until Dec 14" on a *refund* row reads oddly (a refund is taken, not held) |
| H3 User control and freedom | 3 | Type filters (All / Sales / Refunds / Payouts) and links from every sale or refund to its order |
| H4 Consistency and standards | 2 | Fees show as "-$4.30" (hyphen-minus) here and "−$4.30" (true minus) on Order details; the third card style (Night Ink, Awning Mist, white) for one row of facts; table frame differs again from Products and Orders (F5) |
| H6 Recognition rather than recall | 3 | Order numbers, dates, amounts and status visible in each row; entry type has icon + word |
| H7 Flexibility and efficiency | 2 | No date range, no sorting, no export (CSV / statement) for an accountant, 10 rows per page with Next only, filter pills without counts (F4) |
| H8 Aesthetic and minimalist design | 2 | The "How one sale becomes your share" card repeats what Order details already shows, and Available has a ~100px empty band (F1, F3) |
| H10 Help and documentation | 3 | "How it adds up" equation, "Each sale stays on hold for 7 days", "The CommerceHub team pays you outside this site and records it here": the page teaches itself |
| H5, H9 | n/a | Read-only page, no inputs or errors |
| **Total** | **21/32 (66%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Real table with a caption and column headers; the equation's operators carry hidden "minus / equals" words for screen readers ✓; status = icon + text ✓. The pending bar's three segments differ only by close Night Ink shades (F2) |
| Performance | 3 | Light page, no images in the ledger |
| Theming | 3 | Platform layer only, no marigold anywhere (correct: there is no action), but three card treatments and icon tiles push towards a template finance dashboard (F1, F6) |
| Responsive | 3 | Cards stack, the equation becomes a vertical list and ledger rows become expandable cards at 500px ✓; the first ledger row is far down (F7) |
| Implementation integrity | 3 | The numbers add up (973.45 − 38.09 − 382.26 = 553.10 = 20.00 + 533.10; pending 93.48 + 330.88 + 108.74 = 533.10) ✓; minus sign and bidi handling differ by page (F5, Arabic) |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the Available card is stretched to the height of Pending and bottom-aligns "$20.00", leaving a ~100px empty Night Ink band under its heading; the "How one sale…" and "Paid out to you" pair is equal-height with a gap under the shorter one. The equation and the ledger are dense and fine. At 500px the page is very long |
| R2 – photos on product and store cards | **Partial** – the ledger is about money, so entry-type icons (bag, bank, undo) are acceptable there. But "How one sale becomes your share" names two products ("2 × Speckled stoneware mug, 1 × Ramen bowl") with a receipt icon instead of their photos |

## Verdict
The clearest money page in the dashboard: it says what is available, what is coming and when, and shows the arithmetic, so Sam and a first-time seller can follow every number. It falls short on R1 (stretched Available card, an extra explainer card) and on Alex's needs: no date range, sorting or export, which a seller doing their books will want first.

## What works
- Available and Pending side by side, with the pending amount split by release date (Dec 16 $93.48, Dec 18 $330.88, Dec 19 $108.74) and a legend that gives every value in text.
- "How it adds up": one line, What customers paid − Platform fee − Paid out to you = Your balance, each term with a one-line explanation ("7 orders, refunds left out", "5% of item value after discounts"). Totals check out.
- "Paid out to you" lists each payout with its date and reference, and says plainly that payouts happen outside the site, so no seller hunts for a Withdraw button.
- Ledger: real `<table>` with caption; every sale and refund links to its order; the Available column says when money moved, not only a colour.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8 | Available card (Night Ink) | Stretched to the height of the Pending card, with the amount pushed to the bottom (`justify-between` / `mt-auto`), leaving ~100px of empty dark band between "Available" and "$20.00". The wallet icon in a circle adds nothing. | Let the cards size to content: `grid md:grid-cols-2 items-start gap-4`, card `flex flex-col gap-2 p-5`, amount directly under the heading (remove `mt-auto`). Or merge the two into one summary strip: `flex flex-wrap items-baseline gap-x-8` with "Available $20.00 · Pending $533.10" and the release bar below. Drop the icon circles. R1 wins over the Canopy spacing here. |
| F2 | P2 | WCAG 1.4.1 / 1.4.11, H6 | Pending release bar | The three segments are near-identical Night Ink shades separated by thin white gaps; the legend dots repeat those shades, so matching a segment to its date relies on colour. | Label the segments directly (date + amount under each segment, `text-xs tabular-nums`, aligned with `start-[x%]`) or replace the bar with the legend alone as a small list (`<ul>` with date and amount per row). If the bar stays, give it `aria-hidden="true"` (the list already carries the data) and use a 3:1-distinct fill pattern (solid / striped `bg-[repeating-linear-gradient(...)]` / outline). |
| F3 | P2 | R1, H8, R2 | "How one sale becomes your share" card | A worked example of one order (113.04 → −4.30 → 108.74) duplicates the breakdown on Order details and the formula already in "How it adds up". It uses a receipt icon although it names two products. | Remove the card and put the one-line rule under the equation as help text: "Platform fee is 5% of item value after discounts; tax and delivery are not counted." If kept, show the product photos (`size-10 rounded-[8px] object-cover`, overlapping `-ms-2`) instead of the icon, and collapse it into a `<details>` "See an example". |
| F4 | P2 | H7 | Balance history | No date range, no sorting, no export, 10 rows per page with only "Next", filter pills without counts. A seller reconciling a month needs all three. | Add a period select first in the filter row ("This month / Last month / Custom"), "Download CSV" as a line button at the row's end, sortable Date and Amount headers (`<th aria-sort>` + `<button>`), counts in the pills ("Sales 8"), and 25 rows per page with numbered pages. |
| F5 | P3 | H4, DESIGN.md (Own Type, numbers) | Fee and payout amounts | Here negatives use a hyphen-minus ("-$4.30", "-$182.26"); Order details uses a true minus ("−$4.30"). The table also sits in a white card with a hairline under the header, a third list frame after Products and Orders. | One `formatMoney()` helper for every page using `Intl.NumberFormat(locale, { style: 'currency', currency, signDisplay: 'exceptZero' })` (it emits U+2212 in many locales; otherwise replace `-` with `−`), rendered in `<bdi dir="ltr" className="tabular-nums">`. Use the shared `DataTable` frame proposed in `orders.md` F3. |
| F6 | P3 | DESIGN.md (no decorative icon tiles, Two Layers) | Card headers, ledger rows, payouts | Icon-in-circle tiles on every card and every ledger row (bag, bank, undo) repeat the type word beside them ("Sale", "Payout", "Refund"). | Keep the word, drop the tile, or shrink to an inline 16px icon (`size-4 text-dusk-ink`) before the word. Saves ~40px of width per row for the amount columns. |
| F7 | P2 | R1 | 500px | Available (~150px), Pending (~150px), the vertical equation, the sale example and payouts all come before the ledger; the first history row starts far below the fold. | On phones show the two amounts in one strip (F1), fold "How it adds up" into `<details>` (summary: "Your balance $553.10"), drop the sale example (F3). |
| F8 | P3 | H2 | Refund rows | Refunds show "On hold until Dec 14" / "Available since Dec 10", the same wording as sales, which suggests money will arrive. | Word the status by type: for refunds "Taken from pending" / "Taken from available"; show the amount with a true minus in Error Brick text only if it is paired with the word. |
| F9 | P3 | R1, H8 | Page header | Display-size "Balance" + lede (~120px). | See `overview.md` F1 (dashboard title step). |

## Arabic / RTL
- Mirrors correctly: side nav on the right, Available on the right and Pending on the left, the pending bar fills from the right with Dec 16 first, the equation reads right to left (973.45 − 38.09 − 382.26 = 553.10), table columns start from the right ✓. Western digits ✓; dates "12 ديسمبر" ✓; Readex Pro without letter-spacing ✓.
- Money is mostly right here ("‏20.00 US$", marked with RLM), unlike Overview and Orders: this page already wraps amounts, so the same helper should be used everywhere (F5).
- **Negative amounts** render as "-4.30 US$" with an LRM inside: readable but a hyphen, and the sign sits at the visual left. With the shared helper and `<bdi dir="ltr">` this becomes "−4.30 US$" consistently.
- **Sale example product line** displays as "Ramen bowl × 1 ,Speckled stoneware mug × 2": the joined Latin comma scrambles order. Render items as a list (`flex flex-wrap gap-x-3`) with each name in `<bdi>`, or join with the Arabic comma "،" between `<bdi>` items.
- **Untranslated sample data:** payout notes stay English ("Paid to your bank account.", "Your first payout this month.") in the Arabic page. Store payout notes per locale or show a translated label by payout type (Equal Languages).
- In the full-page Arabic capture the CommerceHub logo was not visible at the start of the top bar (the link is in the page structure); same as noted on `edit-product.md`. Check that the logo SVG is not hidden by a `ltr:`-only class.

## Mobile (500px)
- Cards stack; the equation becomes a vertical list with the operators on their own lines; ledger rows become cards with an expand chevron ✓.
- The page is long and the ledger starts late (F7). In the ledger cards, put date, type and amount on one line (`flex justify-between`) and keep the availability text below; the order total and fee can stay inside the expanded part.
