# Search — `/{locale}/search?q=…`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/search?q=mug (and `/ar/search?q=mug`, `/en/search?q=kayak` for no results, `/en/search` with no query) · **Viewports:** 1440×900, 500×900 · **Mode:** Find (results) · **Method:** see `../METHOD.md`

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 4 | Heading repeats the term, lede gives exact counts ("8 products from 4 of 6 stores"), match pills on fronts, street note says which window is open |
| H2 Match system / real world | 3 | Street metaphor reads well here; "Look in the … window" is clear; the shuttered "No “mug” here" labels are understood at a glance |
| H3 User control and freedom | 3 | "Clear search" on no-results; switching language drops `?q=` (F7); no sort or filter on results (F6) |
| H4 Consistency and standards | 3 | Result cards match the featured grid exactly; window plinths duplicate the first results (F2) |
| H5 Error prevention | 3 | Minimum 2 letters stated on the empty-query state; "Add" only on single-variant products |
| H6 Recognition rather than recall | 3 | Every card names its store with tag + face; quick chips remind of possible terms |
| H7 Flexibility and efficiency | 2 | No category, price or store filter and no sort on results; at 8 results fine, at 80 not (F6) |
| H8 Aesthetic and minimalist design | 2 | The street takes the whole first screen before any result; no-results and empty-query states are mostly empty pavement (F1, F3, F4) |
| H9 Error recovery | 3 | No-results names the term and offers “mug”/“tea” + Clear search; but says the same thing three times and offers no products (F3) |
| H10 Help and documentation | 3 | Lede explains "by product, tag or store name" |
| **Total** | **29/40 (73%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | `search` landmark, labelled searchbox and buttons, exact "Add ⁨X⁩ to your ⁨Store⁩ bag" names; hidden shutter labels leak into the tree ("No “” here" on the empty query, "No “mug” here" on fronts that *do* match) (F5); store tag link name includes the category word ("Food and drink Salt Lane Tea") (F8) |
| Performance | 3 | 8 photos + window photos; lazy loading inferred, not verified |
| Theming | 4 | Two Layers kept; tags in store colours and faces; marigold only on the search button |
| Responsive | 2 | At 500px the street strips + window push the first result card ~1.6 screens down; third plinth cut off (F4) |
| Implementation integrity | 3 | Faithful to DESIGN.md's "street of matching fronts above the grid" |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – with results the grid is dense, but the first screen is all awning + street; no-results and empty-query pages are ~60% empty pavement with no products |
| R2 – photos on product and store cards | **Pass** for products (photo in every result card and on plinths) · **Partial** for stores (closed fronts show a line icon / vertical name, no photo) |

## Verdict
The most "CommerceHub" page after Home: the shuttered fronts with "No “mug” here", match pills and store-tagged results tell the multi-store story better than any filter sidebar would. The weak points are what happens *around* results: the street eats the first screen, and the empty states leave a shopper with words and no products.

## What works
- Exact, human counts everywhere: "8 products from 4 of 6 stores", "5 products here match “mug”", "“mug” is sold at 4 of 6 stores".
- The result grid: real photos, store tag in the store's face, "excl. tax", compare-at shown as "Was $26.00" for screen readers.
- No-results copy follows DESIGN.md: names the missing term, suggests broader words, has "Clear search"; Arabic uses guillemets «mug».

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | First screen (1440×900) with results | Awning (≈250px) + street (≈440px) + note fill the whole first screen; the "Every match on the street" grid starts below the fold, after a ~100px gap. A shopper who searched sees one store's three plinths, not their results. | On `/search` make the street compact: `h-[300px]` instead of 440px on `lg`, awning padding `pt-8 pb-6`, and pull the results up with `mt-10` (not the 112px section gap – **R1 overrides DESIGN.md**). Alternative: render the street as a single row of 56px fronts with match pills (`flex h-14 gap-3`) and let the grid be the hero. |
| F2 | P2 | H8, H4 | Open window vs results grid | The open window's three plinths repeat three of the first five grid cards, so the same products appear twice within one scroll. | When `q` is set, show in the window only matches *not* in the first grid row, or replace plinths with the store's match count + "See Copper Kettle's 5 matches" (`#results` filtered by store). |
| F3 | P1 | R1, H9 | No results (`?q=kayak`) | The open window becomes a full ~280px shutter, then the street note, then a dashed empty box, then ~80px gap: about 60% of the screen is shutter and pavement, and "No store sells “kayak” yet" is said three times (shutter label, note, box heading). No products are offered. | Keep the shutter label (signature) but drop the duplicate note text; under the empty box render a `ProductGrid` of 4 featured products titled "Popular on the street" (`grid grid-cols-2 lg:grid-cols-4 gap-x-[22px] gap-y-7 mt-8`). Shrink the shuttered street to `h-[220px]`. |
| F4 | P1 | R1, H8 | Empty query (`/search`) | Shows the street + a dashed "Type a word to search every store" box and nothing else; ~180px of empty pavement before the footer. | Treat the empty query as a browse page: show the category chips from `/stores` and a featured/new-arrivals grid under the prompt; reduce the dashed box to one line inline with the chips. |
| F5 | P2 | WCAG 1.3.1 / 4.1.2 | Closed fronts (all states) | Shutter labels that are not visible are still in the accessibility tree: on `/search` they read "No “” here" (empty term), and on `?q=mug` fronts with a match pill (Salt Lane Tea, Paper & Pine, Byte Bazaar) still expose "No “mug” here". The open window also exposes "No store on the street sells “mug” yet". | Render the label only when the shutter is down: `{isShut && <span className="shutter-label">…</span>}`; or add `aria-hidden` / `hidden` when the shutter is up. Never render the label when `q` is empty. |
| F6 | P2 | H7 | Results grid | No sort (price, newest) and no filter by store/category; the street is the only filter and it shows one store at a time. Seen with "tea": 16 results paged 12 per page, and one store's matches appear only on page 2. | Add a slim toolbar above the grid: store chips with counts (`Copper Kettle 5`, `Salt Lane Tea 1`…) as line pills that filter the grid via `?store=`, and a `<select>` for sort (`h-11 rounded-full border-2 border-[#1b1a3a] ps-4 pe-8`). |
| F7 | P2 | H3 | Language switch | EN ↔ عربي links go to `/ar/search` without `?q=mug`; the shopper loses their search. | Build the href from `useSearchParams()` (see stores F6). |
| F8 | P3 | WCAG 2.4.4 | Store tag on result cards | Tag link's accessible name is "Food and drink Salt Lane Tea" – the category icon's title is read before the store. | Give the category SVG `aria-hidden="true"` and set `aria-label={t('visitStore', { store })}` on the tag link. |
| F9 | P3 | H8 | Window glass (desktop) | ~110px empty glass between the lettering and the plinths (same as Home F5). | `items-start` on the plinth row with `mt-6`, or street height 380px. |
| F10 | P3 | R2 | Closed fronts | Category line icons stand in for stores (teapot, pencil, headphones). Acceptable as category icons (simple items), but a shopper still can't see the store. | As Home F4: a 52px photo of the store's top match where the icon sits (`size-[52px] rounded-[4px] ring-[3px] ring-white object-cover`), icon as fallback. |
| F11 | P3 | Equal Languages | Arabic quick chips | `/ar` chips search Arabic words (كوب، شاي) while all demo products are English-named; verify Arabic terms return results, otherwise the Arabic chips lead to no-results. | Map chip terms to product tags in both languages (`tags: ['mug','كوب']`) or search translated tag fields. *Not verified (no submit was needed to see it; would need a follow-up check).* |

## Arabic / RTL
- Mirrors correctly: heading on the right, search shell with icon at inline start and button at the end, street order starts with Northwind Knits on the right, window lettering and "زُر Copper Kettle" button swap sides, plinth order mirrors ✓.
- Lalezar headline with no tracking ✓; prices "26.00 US$" with Western digits ✓; "غير شامل الضريبة" ✓; category tags are translated here (مأكولات ومشروبات) – unlike `/ar/stores`, where they stay English.
- Vertical shutter labels in Arabic ("لا «mug» هنا") are set top-to-bottom with the end word at the top; in a rotated Arabic line this reads awkwardly. Consider horizontal labels on Arabic (`[dir=rtl]_&:writing-mode-horizontal-tb`) wrapped to 2 lines inside the 88px front.
- The guillemets around a Latin term inside the Arabic heading («mug») should be checked visually; keep the guillemets outside the `<bdi>` so they mirror with the Arabic sentence: `«<bdi>{q}</bdi>»`.
- No overflow at 1440px.

## Mobile (500px)
- Search stacks with a full-width marigold button ✓; quick chips fit on one line ✓.
- Fronts become 66px strips with match pills and shutter labels ("No “mug” here") – compact and readable ✓.
- The open window plus five strips push the first result card to ~1.6 screens down; the third plinth is cut off with no scroll hint. On phones, collapse the open window to a one-line strip with "5 matches" and let the grid start right after the strips.
- Full-page captures at desktop width showed the closed fronts collapsed to thin slivers beside the open window; this may be a capture artefact on very tall viewports – verify the street at 1440×2000.
