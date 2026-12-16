# Edit coupon — `/{locale}/vendor/coupons/{id}` (checked with `cpn-6`, KILN10)

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/coupons/cpn-6 (and `/ar/vendor/coupons/cpn-6`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (edit form + live preview) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only. This page **saves automatically** ("All changes saved"), so nothing was typed into any field; validation and the saving states were not tested.

Shared shell issues (top bar, 64px display title, logo on phones): see `overview.md`. Form and preview layout issues shared with the add form: see `add-coupon.md`.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 2 | The only save feedback is "All changes saved" at the very bottom of the page, ~1,100px below the fields (F1) |
| H2 Match system / real world | 3 | "4 used so far, 46 left", "Shoppers can use it now"; the preview explains why the customer saves $21.71, not $32.20 (lost free shipping) — good, but the headline figure surprises (F5) |
| H3 User control and freedom | 2 | No Save, no Cancel, no undo: every keystroke goes live on an active coupon (F1) |
| H4 Consistency and standards | 2 | Add uses an explicit "Add coupon / Cancel" bar; Edit autosaves. Same form, two save models (F1) |
| H5 Error prevention | 2 | Code and type are locked ✓, but typing "100" for "10" in Percentage would reach shoppers before the seller notices (F1) |
| H6 Recognition rather than recall | 3 | Preview uses the real last order (CH-000120) with product photos |
| H7 Flexibility and efficiency | 2 | No list of orders that used the coupon, no Turn off / Delete / Duplicate here (F4) |
| H8 Aesthetic and minimalist design | 3 | Cleaner than Add; a ~170px empty band inside the preview and a 150px locked-code block (F3, F6) |
| H9 Error recovery | n/a | Not tested (autosave) |
| H10 Help and documentation | 4 | "Good to know" and the free-shipping explanation under the comparison |
| **Total** | **23/36 (64%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 2 | Every field's accessible name is doubled ("Percentage Percentage", "Coupon is on Coupon is on"); "All changes saved" is a plain paragraph, not a live status (F1, F2) |
| Performance | 3 | Two photos; fast |
| Theming | 3 | Platform layer, Night Ink preview ✓; Awning Mist locked-code block outside the awning (F6) |
| Responsive | 3 | Stacks cleanly at 500px; comparison becomes a compact table ✓; save status still at the bottom |
| Implementation integrity | 2 | Two save models for one form; label wiring duplicated |
| **Total** | **13/20** | **Acceptable** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the form is dense, but the preview panel stretches to the form's height and leaves a ~170px empty band above "Customer pays $21.71 less"; the locked code block is ~150px for two facts. 500px is compact (Pass there) |
| R2 – photos on product and store cards | **Pass** – the preview shows the ordered products' photos (large, 2 up); icons only for type, lock, truck note and help rules |

## Verdict
Same strong idea as Add (the real cart, the seller's share) applied to a real order, and the free-shipping note is genuinely helpful. The problem is the save model: a coupon is live money, and this page changes it as you type, with the only confirmation hidden at the bottom and no way back. Fix that and the doubled labels and it is a Good page.

## What works
- The preview uses the coupon's own last order and explains the outcome in words: "The discount takes the items from $322.00 to $289.80. Free shipping starts at $300.00, so the customer pays $15.00 for shipping." A seller learns that this coupon can cost a customer free shipping.
- "Used 4 times, last on Dec 11, 2026" under the title and "4 used so far, 46 left" under the limit give context exactly where it is needed.
- Locked fields are shown as a read-only block with a lock icon and a reason, not as disabled inputs.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | H3, H5, H4, H1 | Whole form, "All changes saved" | Changes save automatically on an active coupon, with no Save, Cancel or undo; the save status is a plain paragraph at the bottom of the page, out of view while editing. Add coupon uses an explicit Add / Cancel bar. | Use the same sticky bar as Add: "Save changes" (marigold, disabled until dirty) + "Cancel" (line), with "Shoppers see changes as soon as you save" beside them, and the `beforeunload` guard. If autosave is kept, debounce 800ms, show the state in the page header (`<p role="status" aria-live="polite" className="text-sm text-dusk-ink">Saving… / Saved</p>` next to the status pill) and add a 10s "Undo" link in a toast. |
| F2 | P2 | WCAG 4.1.2, 2.5.3 | All inputs and the switch | Accessible names are read twice ("Minimum subtotal (optional) Minimum subtotal (optional)"), likely `aria-labelledby` pointing at the label plus a `<label htmlFor>`. Add coupon doesn't have this. | Use one source: `<label htmlFor={id}>` only, and drop `aria-labelledby` (or point it at the label id only, without `aria-label`). Check with the accessibility tree that each field has one name. |
| F3 | P2 | R1, H8 | Preview panel | Panel stretches to the form's height; ~170px of empty Night Ink sits between the free-shipping note and the summary pinned to the bottom. | Same fix as `add-coupon.md` F2: `self-start lg:sticky lg:top-24`, summary first, no `mt-auto`. |
| F4 | P2 | H7, H6 | Page as a whole | The seller can't see which orders used the code, and can't turn it off, duplicate or delete it from here (only from the list). | Add a "Used in 4 orders" section under the form: table with a 40px product photo, order number (link), customer first name, date and discount (`tabular-nums text-end`). Put "Turn off" (line) and a "…" menu (Duplicate, Delete when unused) in the page header beside the status pill. |
| F5 | P3 | H2 | Preview summary | The headline "Customer pays $21.71 less" sits next to "−$32.20" in the table and "$32.20 off" on the list page; without reading the note, it looks wrong. | Make the summary two lines: "Discount $32.20" (big) and "Customer saves $21.71 after shipping" (`text-sm text-ink-mist`), keeping the note. |
| F6 | P2 | R1, Two Layers (Awning Mist) | Locked code block | A ~150px Awning Mist ticket holds the code and "Percentage", plus a sentence below. Awning Mist is reserved for the awning. | One read-only row: `flex items-center gap-3 rounded-[14px] bg-pavement-deep px-4 h-14` with `<code className="font-display text-xl">KILN10</code>`, the type, and the lock icon + "Can't be changed" at the inline end (`ms-auto text-sm text-dusk-ink`). |
| F7 | P3 | H8 | Status pill in the title row | "Active" floats at the far inline end of the header, ~650px from the title it describes. | `<div className="flex items-center gap-3"><h1>…</h1><StatusPill …/></div>`. |
| F8 | P3 | H2 | Start / End date | Same as `add-coupon.md` F7: no time or time zone; Arabic shows US "mm/dd/yyyy" order (values display as 11/20/2026). | Same fix. |

## Arabic / RTL
- Mirrors correctly: form on the right, preview on the left, back arrow points to the inline start, status pill at the inline end, money reads "322.00 US$" ✓, Western digits ✓, no tracking ✓.
- **Quantity scrambles with the product name (P2):** "4 × Dinner plates, set of 4" displays as "Dinner plates, set of 4 × 4" and "1 × Ramen bowl" as "Ramen bowl × 1". Wrap the name in `<bdi>` and build the line as `<span className="tabular-nums">4 ×</span> <bdi>{name}</bdi>`, or put the quantity in its own element (`ms-auto`).
- In the comparison cards the "يدفع العميل" total wraps under its label (cards are narrower in Arabic); give the total row `flex-wrap` deliberately or drop the total to `text-2xl`.

## Mobile (500px)
- One column: title, ticket, fields, then the preview (photos 2 up, compact Without / With table) and "Good to know" ✓. Compact; no R1 problem here.
- The save status is the last thing on a ~2,700px page (F1).
- Not verified at 390px.
