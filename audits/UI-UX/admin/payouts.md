# Payouts — `/{locale}/admin/payouts`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/admin/payouts (and `/ar/admin/payouts`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (form + ledger) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: the form was not filled; neither the form's "Record payout" nor any row's "Record payout" was pressed, so validation messages, the per-store "how much you can pay" hint and any confirmation step were not seen. The Recorded payouts store filter was not changed.

**Shell:** top bar, side navigation and page header as in `overview.md` (S1–S7 apply; S5 seen here too); "Payouts" is the current nav item.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | "Ready to pay out $28.10 / 3 stores", on hold, paid so far, per-store balances, last payout date ✓ |
| H2 Match system / real world | 4 | The banner "This page doesn't send money. Pay the store first, … Then record the payment here." prevents the biggest misunderstanding ✓; "Owes $64.10, can't be paid" |
| H3 User control and freedom | 2 | No visible way to correct or void a recorded payout (F5) |
| H4 Consistency and standards | 3 | Same table frame as Orders/Stores; one marigold per region ✓ |
| H5 Error prevention | 2 | Free-text amount with no currency, no max shown until a store is picked; no review step visible before a money record is saved (F2) |
| H6 Recognition rather than recall | 3 | Balances table beside the form; row buttons prefill by store (by their names) |
| H7 Flexibility and efficiency | 2 | No date range, export or pagination on Recorded payouts; no "pay all available" (F6) |
| H8 Aesthetic and minimalist design | 2 | Form helper column and the "Ready to pay out" panel are mostly empty (F1) |
| H9 Error recovery | n/a | Not triggered (form not submitted) |
| H10 Help and documentation | 3 | The banner and "Choose a store to see how much you can pay it." guide the flow |
| **Total** | **24/36 (67%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled fields with visible labels, optional marked in words, an `alert` region ready for errors, tables with captions, row buttons named "Record payout (Copper Kettle)" ✓; negative balance is red **and** worded ✓ |
| Performance | 3 | Light page |
| Theming | 3 | Platform layer only, Error Brick only for the debt ✓; Awning Mist banner, Night Ink KPI panel, grey header bands drift (F7) |
| Responsive | 3 | At 500px the balances become per-store cards with labelled values ✓; the form comes before the balances you need to choose from (F8); ~3,700px |
| Implementation integrity | 3 | Coherent and arithmetically consistent (available 20.00 + 4.24 + 3.86 = 28.10 ✓) |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the form's grey helper column is ~260×270px with one sentence and a button at its foot; the "Ready to pay out" panel has ~170px of empty Night Ink between the figure and its two sub-rows. The tables are dense ✓ |
| R2 – photos on product and store cards | **Partial** – stores appear in both tables as two-letter monograms only (no photo or logo); no product cards here. Icons are used only for simple items (info, clock, bank) ✓ |

## Verdict
A careful, honest money page: it says up front that it doesn't move money, shows exactly who can be paid and who owes money, and keeps a ledger with who recorded each payment. It reads as a sound finance tool. The weak points are layout padding around the form and the lack of a review step and corrections, which matter more here than anywhere else because these records are what stores see as "paid".

## What works
- The "This page doesn't send money" banner: one sentence that prevents a costly misunderstanding (H2/H5 at their best).
- Store balances: Available (bold), Pending, Paid out, Last payout, and the action per row; stores with nothing to pay say "Nothing to pay out" instead of a disabled button; Byte Bazaar's negative balance is Error Brick **and** text ("Owes $64.10, can't be paid") ✓.
- Ledger with reference, note to the store and "Recorded by" (including "A former admin") ✓.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8 | Form helper column, "Ready to pay out" panel | The helper column is a tall grey box with one sentence; the KPI panel stretches to the form's height and leaves ~170px empty. | Single-column form (`max-w-xl`) with the helper sentence under the Store select (`text-sm text-dusk-ink`), and "Record payout" right under the fields. Put the three totals in a strip above (`grid grid-cols-3 divide-x divide-kerb-line rtl:divide-x-reverse`) instead of a tall panel. Saves ~200px and brings the balances table onto the first screen. |
| F2 | P1 | H5 | "Record payout" (form and rows) | A money record that stores will see as "paid" is saved from a free-text amount: no `$` prefix, no `inputmode="decimal"`, no visible maximum before choosing a store, and no review step was visible. A typo (e.g. 2000 for 20.00) could be recorded. | Amount field: `inputMode="decimal"` with a `$` prefix inside the field (`ps-7` + `start-3` prefix), max = available, a "Pay all $20.00" link that fills it. On submit, show a review dialog: "Record $20.00 paid to Copper Kettle, reference TR-2042?" with "Record payout" (marigold) and "Go back". Block amounts over the available balance with an Error Brick message tied by `aria-describedby`. |
| F3 | P2 | R2, H6 | Store cells in both tables | Monograms only; "CK", "BB", "PP" collide with other stores at scale (see `stores.md` F1). | Store logo/cover thumbnail (`size-8 rounded-[6px] object-cover`), monogram fallback. |
| F4 | P2 | H1 | Row "Record payout" buttons | It isn't clear what they do (fill the form above? open a dialog?). If they scroll to and prefill the form, nothing on the row says so. | Open the record dialog in place, prefilled with the store and its available amount (`<dialog>` with `aria-labelledby`), so the operator never loses the row. |
| F5 | P2 | H3 | Recorded payouts | No way to correct or void a wrong record, and no status (e.g. "Confirmed by store"). | Row menu (`…`) with "Correct" and "Void" (Error Brick, confirm + reason); voided rows stay visible with a struck amount and "Voided by … on …". |
| F6 | P3 | H7 | Recorded payouts | Only a store filter; no date range, export, totals or pagination. | Add a date-range select, a total line under the Amount column (`tfoot`), "Export CSV", and pagination at 25. |
| F7 | P3 | Two Layers, DESIGN.md (no identical bordered cards) | Containers | Awning Mist banner, Night Ink KPI panel, white bordered form card with a grey inset, white cards with grey header bands. | Banner as a compact pill row (`rounded-full bg-white border border-kerb-line px-4 py-2`); tables in the shared `DataTable` frame (see `orders.md` F6). |
| F8 | P2 | H6, R1 | 500px order | On phones the empty form comes first (~520px) and the balances you choose from come after; with the KPI panel, the first balance row is ~1,000px down. | Order on phones: totals strip → balances (each row's button opens the dialog, F4) → ledger. Hide the standalone form behind "Record a payout" on small screens. |

## Arabic / RTL
- Mirrors correctly: banner icon at the inline start, form fields right-aligned with labels above, tables right to left, amounts "20.00 US$" and the negative "-64.10 US$" ✓, Lalezar headings ✓.
- **Numeric dates** («2026/12/11») vs "Dec 11, 2026"; use the medium date style (see `alerts.md`).
- The Note column mixes English notes aligned to the left ("Paid to your bank account.") with Arabic «بلا ملاحظة» aligned right in the same column. Keep `dir="auto"` on the note text but put it inside a cell with `text-start`, so every value starts at the column's inline start.
- Notes "for the store" are English sample text; fine, but the field could hint which language the store reads.
- No overflow at 1440px.

## Mobile (500px)
- Fields go full width ✓; balances become per-store cards with labelled Available / Pending / Paid out / Last payout and the row button ✓; the ledger becomes cards ✓.
- See F8 for the order of blocks. Shell: see `overview.md` S3/S4.

## Admin vs vendor
- The vendor Balance page shows the same Available / Pending split from the store's side; the admin wording ("Still on hold", "Pending") and the vendor's should use one term for the same money.
