# Home — `/{locale}`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en (and `/ar`) · **Viewports:** 1440×900, 500×900 · **Mode:** Persuade (landing) · **Method:** see `../METHOD.md`

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Street note says which window is open; empty cart gives no next step beyond text (F3) |
| H2 Match system / real world | 3 | Street vocabulary is clear; "Letter your own front" is opaque to new sellers (F7) |
| H3 User control and freedom | 3 | Windows switch freely; no way back to the first window state after search other than clearing |
| H4 Consistency and standards | 3 | Store cards in the directory have no picture while product cards do (F2) |
| H5 Error prevention | 3 | "Choose options" vs "Add" is clear per product |
| H6 Recognition rather than recall | 3 | Closed fronts show only a vertical name + category icon (F4) |
| H7 Flexibility and efficiency | 3 | Quick chips are good; no category entry point (F8) |
| H8 Aesthetic and minimalist design | 2 | Large empty areas: cart section, window glass, section gaps (F1, F3, F5) |
| H9 Error recovery | n/a | No error state on this page (search errors handled on /search) |
| H10 Help and documentation | n/a | Landing page |
| **Total** | **23/32 (72%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Good landmarks, skip link, labelled street buttons; product photos in the street plinths need alt check (F10) |
| Performance | 3 | Eight full photos + street + studio; lazy-loading below the fold is inferred, not verified |
| Theming | 4 | Platform/store layers kept apart; tokens consistent |
| Responsive | 3 | Street becomes strips at narrow widths; plinths slide sideways (third plinth cut at 500px) |
| Implementation integrity | 3 | Strongly authored; matches DESIGN.md closely |
| **Total** | **16/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Fail** – cart section, window glass band and 112px section gaps |
| R2 – photos on product and store cards | **Partial** – product cards ✓; store directory and closed fronts have no photo |

## Verdict
Clearly authored for CommerceHub: the cobalt awning, the street of shopfronts and the store faces could not belong to another product. The page's problems are density, not identity: on an empty cart, about a third of the page below the fold is empty pavement.

## What works
- The awning + search is the strongest first screen on the site: one marigold action, quick chips, a clear headline.
- Featured grid: real product photos, the store tag on every card, "excl. tax", "Add" vs "Choose options". This is exactly R2.
- Store names in their own faces make the directory scannable at a glance (Own Type Rule done well).

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | Between every section | Sections sit 112px apart (DESIGN.md spacing). With the long headings that wrap to two lines, each break reads as a blank band. **R1 overrides DESIGN.md here.** | Change the section token: `py-16 md:py-20` → about 64px desktop / 48px phone (`space-y-16 lg:space-y-16` on `<main>`), and the studio band's top margin from 120px to 80px. |
| F2 | P1 | R2, H4 | "Every front on the street" directory | Store rows are name + description + "Visit". No photo, so the stores look less real than the products above them. | Add a 96×72 (desktop) / 64×64 (phone) `next/image` of the store's cover photo at the row's start (`rounded-[14px] object-cover`), keep the name in the store face. Fall back to `tint` + category icon only when the store has no photo. |
| F3 | P1 | R1, H8 | "Your cart, packed by store" (empty cart) | The bags column shows one centred sentence in a box as tall as the three steps: roughly 400×350px of empty pavement on desktop. | When the cart is empty, collapse the section to the three steps in one horizontal row (`grid md:grid-cols-3 gap-6`) with the empty-cart line under them, or hide the section until the cart has a bag and show the steps on /cart instead. |
| F4 | P2 | R2, H6 | Closed shopfronts in the street | Each closed front is a vertical name and a category line icon. A shopper can't see what a store sells until it is opened. | Keep the front, but put a small product photo (the store's first featured product, 52px, 3px white frame like the plinths) where the category icon sits; keep the icon as the fallback. |
| F5 | P2 | R1 | Open window glass (desktop) | Between the window lettering and the plinths there is a ~110px empty band of glass. | Reduce the street height from 440px to ~380px on desktop, or align plinths to `items-start` under the lettering with `gap-6`. |
| F6 | P2 | H8 | Open window plinths | Product photos on plinths are 84px squares, small for the hero's only products. | Raise to 112–120px (`size-28`) on ≥1080px; keep 84px on strips. |
| F7 | P2 | H2 | Studio band heading "Letter your own front" | The metaphor is charming but doesn't say "open a store" until the button. | Add the plain promise in the lede's first words ("Open your own store on CommerceHub…"); keep the heading. |
| F8 | P2 | H7 | Below the awning | No way to shop by category, although every store has one (clothing, tea, home…). | Add a single row of category chips (line pills) under the street note linking to `/search?category=…`. |
| F9 | P3 | H8 | Studio band | The band and maker panel take ~520px for a seller pitch on a shopper page. | Cap the band at ~420px by tightening its padding (`py-16`) and the maker panel to `p-6`. |
| F10 | P2 | WCAG 1.1.1 | Street plinth photos | The snapshot shows the plinth photos without names; if they are decorative (`alt=""`) that is right, since the price tag names the product. Verify they aren't announced as file names. | Keep `alt=""` on plinth photos; the tag carries the name. |

## Arabic / RTL
- Mirrors correctly: header, awning columns, search (icon at inline start, button at end), the street order (Northwind Knits on the right), window lettering and "زُر" button, plinth order.
- Arabic display uses Lalezar with no tracking ✓. Prices read "26.00 US$" with Western digits ✓.
- Vendor descriptions stay English inside Arabic sentences ("Wheel-thrown mugs…"); this is vendor content, but the window lettering then has two directions in two lines. Wrap the description in `dir="auto"` (already right-aligned well) – no defect seen.
- No overflow seen at 1440px.

## Mobile (500px)
- Header collapses to logo, language, person icon, cart ✓.
- Street turns into horizontal strips ✓, but strips are 66px each: six of them plus the open window push the featured products below two full screens. Consider showing only the open window plus a sideways-scrolling row of store chips with photos (F4) on phones.
- Third plinth in the open window is cut off at the edge and needs a sideways swipe; add a visible scroll hint (fade on the inline-end edge).
