# Create account — `/{locale}/register`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/register (and `/en/register?type=vendor`, `/ar/register?type=vendor`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (form) with a Persuade side panel · **Method:** see `../METHOD.md`

Looked only: nothing typed, nothing submitted. Error states judged from the markup (an empty `alert` region sits above the submit button).

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Submit label follows the choice ("Create shopper account" / "Create vendor account"); live "0 of 20 characters" counter on the store name |
| H2 Match system / real world | 3 | "Shopper / Vendor" is clear; type options named by style ("Condensed", "Serif") rather than font names ✓ |
| H3 User control and freedom | 3 | Account type switches in place; `?type=vendor` deep-links the seller form; "Sign in" link for existing users |
| H4 Consistency and standards | 2 | Different layout from Sign in (no illustration, two competing display headlines); dashed "Opening a store?" box borrows the empty-state outline (F4, F5) |
| H5 Error prevention | 3 | Password hint "At least 8 characters" under the field, counter on store name; hint not tied to the field by `aria-describedby` (inferred, F7) |
| H6 Recognition rather than recall | 3 | Swatches and type chips are shown, not described; the shopfront preview is on the desktop side only (F3) |
| H7 Flexibility and efficiency | 3 | One page for both roles; no social sign-up, acceptable for the demo |
| H8 Aesthetic and minimalist design | 2 | Large empty pavement under the side panel; the submit button falls below the first screen (F1, F2) |
| H9 Error recovery | 3 | `alert` region exists; error copy not visible without submitting (not verified) |
| H10 Help and documentation | 3 | Three-step "One account, every shopfront" explains bags and checkout plainly |
| **Total** | **28/40 (70%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Radios in labelled `group`s with descriptions in their names; swatches are named radios ("Paprika"…); hint text association not visible (F7) |
| Performance | 4 | Text, CSS shopfront and a handful of store faces; renders instantly |
| Theming | 3 | Studio band reused on pavement; dashed box drift (F5); preview panel square-cornered while DESIGN.md gives the maker panel 20px (F8) |
| Responsive | 3 | Stacks cleanly at 500px, but the shopfront preview drops below the submit button (F3) |
| Implementation integrity | 3 | Solid, well-labelled form; layout is a generic two-column with a sparse end column |
| **Total** | **16/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Fail** – shopper form: the end column stops ~300px above the form's end (~300px of empty pavement) and ~120px more before the footer; vendor form: ~600px of empty pavement under the dark preview panel |
| R2 – photos on product and store cards | **Pass** (no product/store cards; numbered circles and swatches are simple items) |

## Verdict
Recognisably CommerceHub: "Letter your own front", the shutter preview with "Opening soon", swatches and store type chips carry the brand straight into sign-up, and the form stands on a Night Ink kerb. The page is let down by layout: two display headlines fight across a wide gap, and the end column is short, leaving a tall empty strip beside the form, which is exactly what R1 rules out.

## What works
- One form for both roles, with the submit label stating the outcome ("Create vendor account").
- The seller section: 7 named swatches, 5 type chips each set in its own face, a "0 of 20 characters" counter and "Shown on your fascia, your window and your bags" – clear and on-brand.
- The shopper-side explainer (three numbered steps) teaches the one-bag-per-store idea before the first purchase.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | End column, both account types (desktop) | The side panel is much shorter than the form: ~300px of empty pavement beside the shopper form, ~600px beside the vendor form. **R1 overrides DESIGN.md's generous spacing here.** | Make the side panel sticky so it fills the column as the form scrolls: `aside className="lg:sticky lg:top-24 self-start"`; and narrow the grid to `lg:grid-cols-[minmax(0,32rem)_minmax(0,26rem)] gap-12 justify-center` so both columns sit together instead of at the 1240px edges. |
| F2 | P1 | H8, H1 | Shopper form at 1440×900 | The marigold "Create shopper account" button sits below the first screen; the two-line display "Create account" and its lede take ~250px above the form. | Cut the head: one-line headline (`text-[clamp(2rem,3vw,2.6rem)]`), drop the lede (the account-type group says it), and tighten field gaps to `space-y-4`. The button should land above 900px. |
| F3 | P1 | H6 | Vendor form at 500px | The shopfront preview ("Letter your own front") renders after the submit button, so on phones a seller picks color and type without seeing them applied. | On `<lg`, move the preview above the store fields: render the preview inside the vendor fieldset (`order-first lg:order-none`), scaled to a 120px-tall strip (`h-30`), and keep the benefit list after the button. |
| F4 | P2 | H4, Two Layers (headline count) | Page head | Two display headlines ("Create account" and "One account, every shopfront"/"Letter your own front") at the same size compete; the eye has no clear start. | Keep the display size for "Create account" only; set the side heading as `text-xl font-semibold` (title scale) or drop it and let the steps/preview speak. |
| F5 | P3 | DESIGN.md (dashed = empty state) | "Opening a store?" box (shopper) | A 2px dashed outline is reserved for empty states. Here it holds a tip. | Make it a plain row with a cobalt inline link that switches the radio: `<p className="text-dusk-ink">Opening a store? <button className="text-cobalt underline" onClick={() => setType('vendor')}>Switch to Vendor</button></p>`. |
| F6 | P2 | Equal Languages, Own Type | `/ar` type chips | On `/ar` the five type chips show Arabic labels in Readex Pro ("مضغوط", "بزوائد"…), so the chips no longer show what each face looks like. | Render each chip's sample in its face regardless of locale: `<span lang="en" dir="ltr" className={face.className}>Aa</span>` before the translated label (`ms-2 text-sm`). |
| F7 | P2 | WCAG 1.3.1 / 3.3.2 | Password hint, store-name help and counter | "At least 8 characters", "Shown on your fascia…" and "0 of 20 characters" are separate nodes; no `aria-describedby` shows in the tree (inferred). | `<input aria-describedby="pw-hint" />` + `<p id="pw-hint">`; for the store name `aria-describedby="store-help store-count"` and `aria-live="polite"` only on the counter when it is near the limit. |
| F8 | P3 | DESIGN.md (panel 20px) | Dark preview panel | Square corners; DESIGN.md gives the studio maker panel a 20px radius. | `rounded-[20px] overflow-hidden` on the Night Ink panel. |
| F9 | P3 | H5 | Full name / email fields | No visible `autocomplete` hints (inferred); browsers may not offer saved name/email. | `autoComplete="name"`, `autoComplete="email"`, `autoComplete="new-password"`; `inputMode="email"`. |

## Arabic / RTL
- Mirrors correctly: form on the right, preview panel on the left, radios before labels on the right, "إظهار" at the inline end, counter "0 من 20 حرفًا" at the inline end, swatch row starts at the right ✓.
- Lalezar headings, Readex Pro body, no tracking ✓; Western digits in the counter ✓.
- Preview fascia shows "متجرك" in the Arabic fallback; fine. Type chips lose their face samples (F6).
- No overflow at 1440px.

## Mobile (500px)
- Header collapses to logo, "عربي", account icon, cart ✓.
- Account-type cards stack full width; swatches stay on one row (32px circles; tap targets look under 44px, so add `p-1.5` hit area around each swatch).
- The typeface chips wrap to two rows with "PIXEL" alone on the second.
- Preview drops below the submit button (F3); the dark band then runs to the footer with no gap (fine).
