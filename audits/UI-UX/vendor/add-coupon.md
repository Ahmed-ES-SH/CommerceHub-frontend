# Add coupon — `/{locale}/vendor/coupons/new`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor/coupons/new (and `/ar/vendor/coupons/new`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (form + live preview) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: typed an invalid code and "10" in Percentage to see validation and the preview, then left the page and accepted the browser's "leave page?" dialog, so nothing was kept. "Add coupon" was not pressed.

Shared shell issues (top bar, 64px display title, logo on phones): see `overview.md`.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Live preview updates as you type; inline error on blur; the sticky bar says "Shoppers can use it as soon as you add it" |
| H2 Match system / real world | 4 | Seller money language: "Customer pays $2.96 less", "Your share is $40.51 ($43.34 without the coupon)", "Counted before the discount" |
| H3 User control and freedom | 3 | Cancel and "Back to coupons"; the browser warns before leaving a filled form ✓ |
| H4 Consistency and standards | 3 | Optional fields say "(optional)"; type tiles, switch and pills follow the seller kit |
| H5 Error prevention | 3 | Warns "You can't change the code or type later"; code is upper-cased as you type; the preview still shows an invalid code (F3); no start/end check or time zone (F7) |
| H6 Recognition rather than recall | 3 | Example cart uses a real product with its photo; type tiles show icon + word |
| H7 Flexibility and efficiency | 2 | No code suggestion, no quick values (10 / 15 / 20%), no "copy from an existing coupon" (F6) |
| H8 Aesthetic and minimalist design | 2 | ~620px Night Ink panel holding one sentence before any input; a ~250px gap inside it after input (F1, F2) |
| H9 Error recovery | 3 | Error says how to fix ("Use 3 to 40 letters, numbers, - or _."), Error Brick border + icon + text |
| H10 Help and documentation | 4 | "Good to know" covers the three rules sellers ask about (once per customer, unpaid orders, cancelled orders) |
| **Total** | **30/40 (75%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Every field labelled, type is a named radio group, "Coupon is on" is a real `switch`, preview is a `status` region; the error is not exposed as invalid or linked to the field in the accessibility tree (inferred, F4) |
| Performance | 3 | One example photo; preview recalculates instantly |
| Theming | 3 | Platform layer, one marigold "Add coupon" in the sticky bar ✓; Night Ink preview panel reads like the studio band ✓; the "Coupon is on" grey well and cobalt switch are fine |
| Responsive | 2 | At 500px the sticky bar is two rows (~130px) and the preview only appears after the whole form (F8) |
| Implementation integrity | 3 | Solid form; small gaps (error wiring, preview with invalid code) |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Fail** on desktop before input: the preview column is a ~620×640px Night Ink panel with one line ("Enter a percentage or an amount to see an example."). After input it still holds a ~250px empty band between the comparison and the "Customer pays … less" line. **Partial** at 500px (the form is compact, but the bar eats ~130px) |
| R2 – photos on product and store cards | **Pass** – the example cart shows the product photo; icons only on the two type tiles and the three rules (simple items) |

## Verdict
The best idea on the seller side so far: a live "what this coupon does to a real cart" that shows the customer's total and the seller's share with and without the coupon. That is exactly the question a small store owner has. The page is let down by layout: the preview panel is huge and empty until you type, and stretches to the form's height afterwards. Fix the panel's height and this is a Good-to-Excellent form.

## What works
- "Your share is $40.51, $43.34 without the coupon" shows the cost of the discount to the seller, not just to the shopper. Rare and valuable.
- Clear labels, optional fields marked "(optional)", unit suffixes inside the fields (%, USD), and the irreversible choice is called out before saving.
- Sticky action bar keeps "Add coupon" (marigold) and "Cancel" (line) in view on a long form, with a one-line consequence beside them.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | Preview panel, before input | The panel takes the whole right column (~640px tall) and shows one sentence. The first screen is half empty dark panel. | Show the example straight away with a default (e.g. 10%) in Dusk-Ink "example" styling, replaced as soon as the seller types; or, if kept empty, size the panel to its content: `self-start lg:sticky lg:top-24` on the panel and a 160px placeholder with the example product photo. Move "Good to know" into the panel under the preview so the column carries both. R1 wins over DESIGN.md's generous space. |
| F2 | P2 | R1, H8 | Preview panel, after input | The summary ("Customer pays $2.96 less" / "Your share is $40.51") is pushed to the panel's bottom, leaving ~250px of empty Night Ink between it and the comparison cards; the photo card also leaves half its row empty. | Drop `justify-between` / `mt-auto` on the summary; stack: summary first (it is the answer), then comparison, then the example item. Put the item as a 56px row (`flex items-center gap-3`, `size-14 rounded-[8px] object-cover`) instead of a half-width card. With `self-start` the panel ends where its content ends. |
| F3 | P2 | H5 | Preview heading | With an invalid code typed, the preview says "What BADCODE! does to a real cart" and "With BADCODE!", presenting an invalid code as if it will work. | Use the code in the preview only when it passes validation: `const label = codeValid ? code : t('thisCoupon')` ("this coupon"). |
| F4 | P2 | WCAG 3.3.1, 4.1.2 | Code field error | The error text appears visually, but the field isn't reported as invalid and the error isn't tied to it (inferred from the accessibility tree), so a screen-reader user hears only the help text. | `<input aria-invalid={!!error} aria-describedby={error ? `${id}-error ${id}-help` : `${id}-help`} />` and `<p id={`${id}-error`} role="alert">`. Show help first and error second, or replace the help with the error while invalid. |
| F5 | P3 | H5, H2 | Code help text | Help says "Letters, numbers, - and _. Always in capitals." but the rule also has a length (3–40), which the seller only learns from the error. | Help: "3 to 40 letters, numbers, - or _. Saved in capitals." (both message files). |
| F6 | P2 | H7 | Code and value fields | Power sellers retype the same patterns; there is no "Suggest a code", no quick values, no "Start from an existing coupon". | Add a line-small "Suggest" pill at the field's inline end (`absolute end-2 top-1/2 -translate-y-1/2`) that fills e.g. `KETTLE10`; add quick chips under Percentage (`10% · 15% · 20%` as three line-small pills, no middle dots in text). |
| F7 | P2 | H2, H5 | Start / End date | Native date fields with no time or time zone: the seller can't tell whether "Dec 31" ends at midnight in their time or UTC. End-before-start was not tested. Arabic shows the English "mm/dd/yyyy" mask. | Add help: "Starts at 00:00 and ends at 23:59, Cairo time" (store time zone from settings). Validate `end >= start` on blur with an inline error. Use a localised date picker (or `lang` on the input) so Arabic shows Arabic month names with Western digits. |
| F8 | P1 | R1, Responsive | 500px sticky bar and order | The sticky bar wraps to two rows: the sentence, then two full-width buttons (~130px, ~15% of the screen) and it covers the field being edited. The preview, the page's reason to exist, appears only after the whole form. | Phone bar: one row `flex items-center gap-2 h-16 px-4`, hide the sentence below `sm` (`hidden sm:block`), buttons `flex-1`. Add a one-line live summary above the form on phones ("Customer pays $41.68, $2.96 less", `role="status"`) linking to `#preview`. Add `scroll-pb-20` on the form so focused fields aren't hidden under the bar. |
| F9 | P3 | R1 | "Coupon is on" | One switch sits in an ~80px grey well. | Make it one row: `flex items-center justify-between py-3 border-t border-kerb-line` with the switch at the inline end. |

## Arabic / RTL
- Mirrors correctly: form on the right, preview on the left, "العودة إلى القسائم" arrow points right (to the inline start) ✓, the type tiles swap, the switch's "on" knob sits at the inline end ✓, sticky bar buttons at the inline end ✓. Readex Pro text, Arabic display face for the title, no tracking ✓.
- Date fields show the English "mm/dd/yyyy" mask inside an Arabic form (F7).
- The code field should be `dir="ltr"` (codes are Latin) so the caret and punctuation behave; not verified with typing in Arabic.
- Preview with values was not re-checked in Arabic.

## Mobile (500px)
- Form is one column, type tiles side by side, dates stacked ✓; the comparison becomes a compact three-column table (label / Without / With), which is better than the desktop's two cards.
- Sticky bar takes two rows and the preview sits below the whole form (F8).
- Not verified at 390px.
