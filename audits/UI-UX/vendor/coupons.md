# Coupons — `/{locale}/vendor/coupons`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/coupons (and `/ar/vendor/coupons`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (list + summary) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: the page opened without sign-in on sample data (store "Copper Kettle", 6 coupons). Edit, Turn off / Turn on and Delete were not pressed.

Shared shell issues (top bar "Sign in" pill, logo missing on phones, 64px display page title, "Landing page" naming, money in Arabic): see `overview.md`.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Status pill on every row, usage bar ("4 of 50"), counts per status, "Last used" with date and order |
| H2 Match system / real world | 3 | Plain words ("Off the items only", "Only at Copper Kettle"); "1, no limit" and "Minimum subtotal" read like field names (F9) |
| H3 User control and freedom | 3 | Turn off / Turn on is reversible; Delete only appears on coupons never used ✓; confirmation step not verified |
| H4 Consistency and standards | 2 | "Turn off" offered on Expired and Limit reached coupons (F2); Delete is an inline red pill here but sits in a "…" menu on Products (F8); every status pill has the same tone (F4) |
| H5 Error prevention | 3 | Delete hidden on used coupons, shown in Error Brick; codes are fixed after use (not verified) |
| H6 Recognition rather than recall | 3 | "Last used" shows the products' photos and the order; codes are shown as chips |
| H7 Flexibility and efficiency | 2 | No search, filter or sort; the status counts aren't links; no copy-code action (F3, F6) |
| H8 Aesthetic and minimalist design | 3 | Calm, readable table; "How coupons work" panel is half empty and "Last used" takes ~310px for one event (F1, F5) |
| H9 Error recovery | n/a | No error or empty state seen |
| H10 Help and documentation | 4 | "How coupons work" (three rules) and a live checkout preview showing exactly what the shopper sees ✓ |
| **Total** | **26/36 (72%)** | **Good** (72%, just over the line) |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled regions, real table with caption and the code as `rowheader`, every button named with its code ("Turn off KILN10"), counts as a `dl`; usage bar is decorative next to its text ✓; status icons unlabelled but text follows ✓ |
| Performance | 3 | Two small photos only; renders quickly |
| Theming | 3 | Platform layer, pill buttons, one marigold "Add coupon" ✓; checkout preview uses the store's colour and face, which is exactly where DESIGN.md allows it ✓; Awning Mist used as a panel and chip fill outside the awning (F5) |
| Responsive | 2 | Table becomes cards ✓, but the first coupon starts ~960px down and the checkout preview disappears on phones (F7) |
| Implementation integrity | 3 | Consistent with the seller shell; Arabic code chips break mid-word (Arabic section) |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** on desktop: the table is dense, but "Last used" has a ~90px dead band under its heading and "How coupons work" leaves ~150px empty under its three items because it stretches to the preview's height. **Fail** at 500px: "Last used" (~400px) and the counts panel (~220px) push the first coupon below the first screen, and each coupon card is ~300px tall |
| R2 – photos on product and store cards | **Pass** – "Last used" shows the ordered products' photos; coupons themselves aren't products, and icons are used only for statuses and the three help rules (simple items) |

## Verdict
One of the more CommerceHub-feeling seller pages: the coupon "ticket", the Night Ink counts panel and the checkout preview in Copper Kettle's own colour and face give it character without getting in the way. The table is clear and every action is named. What it lacks is Operate-mode efficiency (filter, sort, search, copy) and honest actions per state: a seller is offered "Turn off" on a coupon that already can't be used. On phones it loses both the preview and the first screen.

## What works
- The checkout preview ("What shoppers see at checkout") shows the code, the discount line in the bag and the new total, in the store's own colour and face. It answers the seller's real question ("what will my customer see?") and respects the Two Layers Rule.
- Usage is shown as "4 of 50" with a thin bar, and "Limit reached" fills it; a seller sees which codes are running out without maths.
- Accessible names carry the code on every action; Delete is offered only for coupons that were never used.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8 | "How coupons work" panel | The grid stretches this card to the height of the checkout preview, leaving ~150px of empty white card under three short rules. | Add `items-start` to the two-column grid (`grid lg:grid-cols-2 gap-6 items-start`), or move the three rules into the preview card as a compact list under it. Better: turn them into a one-line help row under the table header (`flex flex-wrap gap-x-6 text-sm text-dusk-ink`) and give the preview the full width beside "Last used". R1 wins over DESIGN.md's "generous space". |
| F2 | P2 | H4, H2 | Row actions for Expired and Limit reached coupons | "Turn off" is offered on OPENING15 (expired) and SECONDS5 (limit reached). Neither can be used anyway, so the button does nothing the seller can see; the useful next step (extend the dates, raise the limit) isn't offered. | Drive actions from status: Active → Edit, Turn off; Scheduled → Edit, Turn off, Delete; Expired → "Extend dates" (link to `/vendor/coupons/{id}#dates`); Limit reached → "Raise limit" (link to `#limit`); Off → Edit, Turn on, Delete. One `couponActions(status)` helper, used by table and phone cards. |
| F3 | P2 | H7 | Table and "Your 6 coupons" counts | No search, no status filter, no sort. The five counts (Active 2, Scheduled 1…) look like filters but are plain text. Fine at 6 coupons, slow at 60. | Make each count a `<Link href="?status=active" aria-current={…}>` with `rounded-full px-3 hover:bg-ink-raised`, and filter the table server-side. Add `<th aria-sort>` buttons on Used and Dates. Add a code search (`<input type="search" aria-label="Search codes">`, line pill, 38px) in the "All coupons" heading row (`flex justify-between`). |
| F4 | P2 | H4, H1 | Status pills | Active, Scheduled, Limit reached, Expired and Off all use the same white outline pill; scanning for "what needs me" means reading each one. | Use the shared `StatusPill` with a `tone` map from `overview.md` F4: Limit reached / Expired → `tone="attention"`, Active → `done`, Off → `ended`. |
| F5 | P2 | R1, Two Layers (Awning Mist), H8 | "Last used" panel, code chips | The panel is an Awning Mist block ~310px tall for one event, with ~90px empty under the heading; code chips are also Awning Mist. DESIGN.md reserves Awning Mist for the awning's lede and "Try" label. | Make "Last used" a white strip ~120px tall: `flex items-center gap-5 rounded-[14px] bg-white p-4`, ticket scaled down (`h-20 w-40`), two 56px photos (`size-14 rounded-[8px] object-cover`), then customer/date/order and the saved amount at the end (`ms-auto font-display text-2xl tabular-nums`). Code chips: `bg-pavement-deep text-night-ink font-mono` or Night Ink outline. |
| F6 | P3 | H7 | Code chips | Codes can't be copied in one click; sellers paste them into newsletters and posts. | Wrap the chip in `<button type="button" onClick={() => navigator.clipboard.writeText(code)} aria-label={`Copy ${code}`}>` with a small copy icon (`size-4 ms-2`) and a `role="status"` toast "Copied KILN10" (Night Ink pill, per DESIGN.md Toast). |
| F7 | P1 | R1, Responsive | 500px layout | "Add coupon" full width, the ~400px "Last used" block and the ~220px counts panel come first; the first coupon starts ~960px down. Each coupon card is ~300px (labels stacked, Edit / Turn off as two full-width buttons, Delete as a third full-width row). The checkout preview is removed entirely on phones. | On phones: show "Last used" as one 64px row (photo, code, amount) and the counts as a horizontal pill scroller (`flex overflow-x-auto gap-2 -mx-4 px-4`). Card: `grid grid-cols-2 gap-x-4 gap-y-1` for Minimum / Dates / Used, actions as line-small pills in one row (`flex gap-2`), Delete in a "…" menu. Keep the preview, collapsed: `<details><summary>What shoppers see</summary>…</details>`. |
| F8 | P2 | H4, H3 | Actions column | Rows have 2 or 3 pills of different widths, so the column is ragged, and Delete (destructive) sits next to Edit. Products puts Delete in a "…" menu with a separator; Coupons doesn't. | Keep Edit + the state action as pills and move Delete into the same `RowMenu` component used on Products (`menu` / `menuitem`, Delete last, Error Brick text). Give the actions cell `w-px whitespace-nowrap` so the column hugs its content. |
| F9 | P3 | H2 | Used and Minimum columns | "1, no limit" / "0, no limit" reads like two values glued together; "Minimum subtotal" is checkout jargon. | "1 used · no limit" is a middle-dot string DESIGN.md avoids, so use two lines: `<span className="tabular-nums">1 used</span><span className="block text-sm text-dusk-ink">No limit</span>`. Rename the column "Minimum order" in both message files. |

## Arabic / RTL
- Mirrors correctly: side nav on the right, "أضِف قسيمة" at the inline end, the counts panel and "Last used" swap sides, table starts with the code on the right, actions at the left, usage bars fill from the right ✓. Western digits ✓; money now reads "50.00 US$" with a direction mark, correctly placed ✓ (the Overview problem doesn't appear here). Readex Pro text, Arabic display face for headings, no tracking seen ✓.
- **Coupon codes break mid-word (P1):** "NEWYEAR15" renders as "NEWYEAR1 / 5" and "OPENING15" as "OPENING1 / 5" on two lines inside the chip, because the Arabic column is narrower. A seller would copy the wrong code. Fix: `<code dir="ltr" className="whitespace-nowrap">` on the chip and `min-w-[9rem]` on the code column.
- Dates and the "الحد الأدنى للمجموع الفرعي" header wrap to two lines; with F9's shorter label ("الحد الأدنى للطلب") and `whitespace-nowrap` on dates the rows drop back to one line.
- The checkout preview mirrors (store name on the right, amounts on the left) ✓; the store name keeps its Latin face ✓.

## Mobile (500px)
- Table becomes one card per coupon: code chip, discount at the end, status pill, labelled Minimum / Dates / Used, then actions ✓.
- First screen: title, full-width "Add coupon", "Last used" and the counts; no coupon visible (F7).
- "What shoppers see at checkout" is not rendered at 500px; the phone seller loses the page's best help (F7).
- Not verified at 390px.
