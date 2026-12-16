# Add product — `/{locale}/vendor/products/new`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/products/new (and `/ar/vendor/products/new`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (form) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked and typed only: "Test bowl" in Name, 30 in Price and 20 in Old price to see validation, then left the page (the browser's "leave site?" prompt appeared and was accepted, discarding the values). Save product was not pressed and no photo was uploaded.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | "Not saved yet" in the save bar, live "What shoppers see" preview, web address fills from the name |
| H2 Match system / real world | 3 | Plain labels ("One version / Several options", "Only you can see it"); "Web address" for the slug is friendly |
| H3 User control and freedom | 3 | Cancel, Back to products and a leave-page guard when there are unsaved changes ✓ |
| H4 Consistency and standards | 2 | "Back to products" pill breaks (arrow above the text) (F1); price-row fields sit at different heights (F2); dashed cobalt photo tile borrows the empty-state outline (F5) |
| H5 Error prevention | 3 | Inline check on blur ("The old price must be higher than $30.00."); no required markers anywhere (F4) |
| H6 Recognition rather than recall | 3 | The preview shows the product as a shopper would see it, in the store's colour and face |
| H7 Flexibility and efficiency | 2 | One long page, no keyboard save, category is a flat 17-item select with ">" paths (F7) |
| H8 Aesthetic and minimalist design | 2 | Photos card is ~300px tall for one tile; the photo comes after Basics although it matters most (F3) |
| H9 Error recovery | 3 | Error says what's wrong and the limit, in Error Brick with an icon |
| H10 Help and documentation | 3 | Each section has one line of help ("The first photo is the main one…", "Prices are before tax…") |
| **Total** | **27/40 (68%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Every field has a visible associated label; status is a labelled radio group; the error is text + icon. `aria-invalid` / `aria-describedby` on the failing field not visible in the tree (verify); required fields not marked (F4) |
| Performance | 3 | Light page; preview updates instantly |
| Theming | 3 | Platform layer for the form, store colour and face only in the preview ✓ (Two Layers); dashed cobalt tile and 20px white cards drift (F5) |
| Responsive | 3 | Stacks cleanly at 500px, preview moves to the end; the sticky save bar takes ~130px of the phone screen (F8) |
| Implementation integrity | 2 | Several verified visual bugs: broken back pill, misaligned price row (F1, F2) |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – Basics is dense, but the Photos card is ~300px for a 160px tile with ~900px of empty card beside it, and ~160px of empty column sits under the preview |
| R2 – photos on product and store cards | **Partial** – the preview card is right (store well, photo fills it once added, category icon only as the fallback), but the form treats the photo as an afterthought: third section, not required, and the "Add a photo" nudge is a small line hidden under Status |

## Verdict
A careful form with real CommerceHub thinking: the live preview uses the store's colour band, tint and face, "excl. tax" sits under every price, and validation speaks plainly. It feels less finished than it reads: the back pill and the price row are visibly broken, and the layout puts the product photo (the thing R2 and shoppers care about most) below the fold. For Alex, everything is one long scroll with no shortcut; for Sam, labels are good but required fields and error links need checking.

## What works
- "What shoppers see" preview: store colour band, `tint` well, product name in the store's own face, price and "excl. tax", updating as you type. Store colour appears only here (Two Layers ✓).
- Inline validation on blur with a precise message ("must be higher than $30.00") in Error Brick plus an icon, not colour alone.
- Unsaved-changes protection: "Not saved yet" in the save bar and a browser prompt before leaving.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | H4, Implementation | "Back to products" pill (also on Edit product and Order details) | The arrow icon sits on its own line above the text; the label spills out of the bottom of the 34px pill. | `inline-flex items-center gap-2 h-9 rounded-full border-2 border-night-ink px-3 text-sm font-bold whitespace-nowrap`, icon `size-4 shrink-0 rtl:rotate-180`. |
| F2 | P2 | H4, Implementation | "Options and prices" row | SKU and In stock inputs sit ~15px lower than Price and Old price (the row centres items, and the price fields have a helper line under them). When the old-price error shows, the offset grows to ~25px. | On the grid: `grid grid-cols-4 gap-4 items-start`; give every field the same structure (label → input → optional helper) so inputs share a top line. |
| F3 | P1 | R2, R1, H8 | Section order and Photos card | Photos is the third section, below the fold; the card is ~300px tall for one 160px tile. The only nudge is a small "Add a photo, so shoppers can see what they buy." line under Status. | Move Photos to the top of the start column, beside the preview: `grid lg:grid-cols-[1fr_320px]` with Photos first. Make the tile row `flex flex-wrap gap-3`, tiles `size-28`, and the card padding `p-5`. Make at least one photo required for "Active" (save as Draft without one) and say so in the help line. |
| F4 | P2 | WCAG 3.3.2, H5 | All fields | Nothing shows which fields are required (only "Old price (optional)" is marked). A seller finds out on save. | Mark the optional ones only, consistently ("Description (optional)", "SKU (optional)"), or add `aria-required="true"` + a visible "Required" after required labels (`text-dusk-ink text-sm ms-1`). On error, set `aria-invalid="true"` and `aria-describedby={errorId}`, and move focus to the first invalid field on save. |
| F5 | P3 | DESIGN.md (dashed line = empty state only), Market Light | "Add photos" tile | Dashed cobalt outline on Awning Mist fill: a second loud colour block in a region whose one action is the marigold "Save product". | Use a quiet upload tile: `rounded-[14px] border-2 border-kerb-line bg-white hover:border-night-ink` with the icon and "Add photos" in Night Ink; keep the dashed Kerb Line only when the list is empty, per DESIGN.md. |
| F6 | P2 | R1 | Start column vs preview column | The preview card ends ~160px above Basics; the column below it is empty pavement while Basics continues. | Make the preview `lg:sticky lg:top-24 self-start` so it follows the form, and put the Photos tiles inside the same column under it. |
| F7 | P3 | H7 | Category select | One flat native select of 17 options written as "Home and kitchen > Mugs and cups". | Group with `<optgroup label="Home and kitchen">` and short option names; default to the store's most-used category. |
| F8 | P2 | R1 | Save bar at 500px | The sticky bar holds "Not saved yet" on one line and two full-width buttons on the next: ~130px, a seventh of the screen, over the form. | On phones: one row, `flex items-center gap-3 h-16 px-4`, status as small text at the start (`text-sm truncate`), Cancel as a text link and Save as the marigold pill. |
| F9 | P3 | H7 | Save | No keyboard shortcut and the save bar only shows "Not saved yet"; after typing it doesn't say "Unsaved changes". | Add `Ctrl/Cmd+S` → submit (prevent default) and change the status to "Unsaved changes" once the form is dirty. |
| F10 | P3 | R1, H8 | Page header | Display-size "Add product" (~64px) plus "A new piece for the Copper Kettle shelf" before the form. | Same as `overview.md` F1: dashboard title step and back link inline. |

## Arabic / RTL
- Mirrors correctly: side nav on the right, back arrow points right, preview column moves to the left, radio cards, "USD" suffix at the inline end of price fields, save bar buttons on the left ✓. Western digits ✓; "غير شامل الضريبة" under prices ✓.
- **Web address field:** the fixed prefix `/s/copper-kettle/products/` sits on the right and the slug on the left, so the address reads backwards. A URL is LTR text: give the whole field group `dir="ltr"` (keep the label RTL) so it reads `/s/copper-kettle/products/test-bowl` left to right.
- The "SKU" label is "رمز المنتج (SKU)": good. Section headings use Readex Pro bold rather than Lalezar; acceptable for a tool, but the English uses Anybody for the same headings, so the two languages differ in weight. Pick one rule for dashboard section headings in both.
- Same field misalignment in the price row (F2).

## Mobile (500px)
- Sections stack: Basics, Photos, Options and prices, then the preview at the end ✓. Status radio cards go full width ✓.
- Save bar ~130px (F8). The preview at the end is ~420px tall with a mostly empty well; on phones show it as a compact row (64px thumbnail + name + price) or behind a "Preview" button.
- Not verified at 390px.
