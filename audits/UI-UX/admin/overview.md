# Admin overview — `/{locale}/admin`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/admin (and `/ar/admin`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (platform admin dashboard) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: the page opened without sign-in on sample data. Nothing was pressed except opening and closing the phone menu.

## The shared admin shell (applies to every admin page)

The other admin files refer to this section instead of repeating it.

**What it is**
- **Top bar:** white, ~64px, Kerb Line hairline under it, no awning edge and no footer ✓ (DESIGN.md Dashboards). Start: logo (without tagline) and a bold "Admin" label. End: "View site" text link, "EN / عربي" language switch (current language underlined), and a 44px Night Ink line pill "Sign in".
- **Side navigation:** a ~232px Night Ink rail, full height, eight items with a line icon and a label: Overview, Stores, Orders, Alerts (white count badge "5", accessible name "Alerts, 5 open"), Payouts, Users, Categories, Featured products. The current item gets an Ink Raised pill and a marigold icon. It is a labelled `<nav aria-label="Admin navigation">` inside an `<aside>`.
- **Page header:** the page title in Anybody at display size (~64–70px) with a one-line Dusk Ink lede under it ("What needs you today, and how the street is selling"); ~135px from the bar to the first content.
- **Phone (500px):** the bar shows a menu button (marigold count "5" on it, name "Menu, 5 open alerts"), the word "Admin" and an account icon button; the logo is gone. The menu opens a Night Ink drawer with the same eight items, "View site" and the language link; Esc closes it ✓.
- **Loading:** each block first shows a `role="status"` line ("Loading waiting stores…", "Loading the sales numbers…") ✓.

**Shell findings (S-series, counted once here, not again on other pages)**

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| S1 | P2 | H2, H1 | Top bar "Sign in" pill | The bar says "Admin" and shows live platform data, but also offers "Sign in". In the public demo it reads as broken or as if the operator is not who the page says. Same as vendor `overview.md` F9. | While the dashboards are public, swap the pill for a `Demo admin` tag (`inline-flex h-8 items-center rounded-full bg-pavement-deep px-3 text-sm`) and move "Sign in" into the account menu; when signed in, show the account menu only. One `DashboardBar` component for both dashboards. |
| S2 | P2 | R1, H8 | Page header (every admin page) | Display-size title + lede take ~135px before any content. In a tool the title only labels the page. R1 wins over DESIGN.md's generous spacing. | Dashboard title step: `font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-none`; lede inline after it on wide screens (`flex flex-wrap items-baseline gap-x-3`, lede `text-sm text-dusk-ink`); `mb-5` instead of ~`mb-9`. Put the page's main action on the same row (`justify-between`). Saves ~50–60px on every admin page. |
| S3 | P2 | DESIGN.md Logo, H4 | Top bar below ~560px | The logo disappears; only "Admin" is left. DESIGN.md asks for the mark alone (48px) on phones. Same as vendor F8. | `<SiteLogo variant="mark" className="h-12 w-auto md:hidden" />` after the menu button, full logo `hidden md:block`. |
| S4 | P3 | H8, WCAG 2.4.6 | Phone drawer | "Admin navigation" is printed as a visible paragraph under the "Menu" heading; it duplicates the nav's label. Same as vendor. | Keep it as `aria-label` on the `<nav>` only; remove the `<p>`. |
| S5 | P3 | H3 | Language switch on `/ar/...` before hydration | On first paint the "EN" link points to the site home (`/en`), and only after hydration to the same admin page. A fast click loses the operator's place. | Build the switch href on the server from the current pathname (`headers()`/`usePathname` in a server-safe wrapper, or pass `pathname` from the layout) so the first HTML already links to `/en/admin/...`. |
| S6 | P3 | WCAG 4.1.2 (not verified) | Side nav current item | The current item is styled, but the accessibility tree did not expose `aria-current`. | `<Link aria-current={active ? "page" : undefined}>` in the nav item component. |
| S7 | P3 | H7 | Side nav | No global search (order number, store, user email) anywhere in the shell; an operator has to know which list to open first. | Add a search field in the bar (`type="search"`, "Order, store or user", `h-10 w-80 rounded-full border-2 border-night-ink ps-4`) that routes to the right list; `/` as a shortcut. |

**Shell strengths:** one bar, no awning, no footer, Kerb Line hairline, a clear side rail with icon + label for every item, a live alert count on the nav item, skip link, mirrored correctly in Arabic (rail on the right, bar order reversed, logo not mirrored).

**Admin vs vendor shell (consistency):**
- Same bar height, hairline, rail, drawer, "Sign in" pill and display-size page title on both ✓ (and the same S1–S4 problems).
- The vendor bar names the store ("Copper Kettle"); the admin bar shows the word "Admin". Fine, but the admin label is set bold at the same size as a heading; make it a small tag (`rounded-full bg-pavement-deep px-2.5 text-sm font-semibold`) so it reads as a role, not a title.
- The vendor header carries the page's main action ("Add product") on the title row; admin pages have none on the Overview (correct, nothing to create) but should use the same slot where they do (Categories, Featured).
- The vendor Overview shows a date; the admin Overview shows none and no data range (see F5).

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Leads with "2 stores waiting for review" and "5 open alerts" with the most urgent one spelled out; no "as of" time on the numbers (F5) |
| H2 Match system / real world | 3 | Plain operator words with honest sublines ("Our 5%, without refunded orders. Stripe's fees are not taken off yet."); "Sign in" in the bar (S1) |
| H3 User control and freedom | 3 | Every block links out ("Review stores", "Open alerts", "Open payouts", "See all stores") |
| H4 Consistency and standards | 2 | Five container treatments on one page: Night Ink panel, Awning Mist panel with a white card inside, white bordered cards, pavement cards nested in a white card, and two different Top-stores card shapes (F3, F6) |
| H6 Recognition rather than recall | 3 | Top stores carry photos and monograms; pending stores on phone collapse to two identical "LL" tiles (F2) |
| H7 Flexibility and efficiency | 2 | All-time totals only, no range, no trend, no orders / stores / users counts; only one alert shown (F5, F7) |
| H8 Aesthetic and minimalist design | 2 | Calm, but the two KPI cards and the review panel are half empty (F1) |
| H10 Help and documentation | 3 | Each number explains what it includes; "gross" and Stripe fees are explained in place |
| H5, H9 | n/a | Read-only page, no inputs or error states |
| **Total** | **21/32 (66%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled regions, h1→h2→h3 order, status lines while loading, money as text, stacked bar backed by a `<dl>` ✓; pending-store links read the whole card ("Loom & Ladder Loom & Ladder goods made in small runs. Sent Dec 10") (F8) |
| Performance | 3 | Fast render, five cover photos; blocks load separately with status text |
| Theming | 3 | Platform layer only, one marigold action ✓; decorative icons on KPI cards, nested cards and Awning Mist used as a panel colour drift from DESIGN.md (F3, F4) |
| Responsive | 3 | Stacks cleanly to one column at 500px; the page grows to ~2,900px and the pending stores lose their identity (F2, F9) |
| Implementation integrity | 3 | Coherent; container styles vary block to block |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the "Sales volume" and "Commission" cards are ~265px tall for one number each, with an ~80px empty band between number and caption; the review panel leaves its last third (~230×250px) empty with two stores; the alerts panel has ~70px of empty mist above its card; page ~2,000px tall at 1440 |
| R2 – photos on product and store cards | **Partial** – Top stores show a cover photo ✓; the pending stores are drawn shopfronts with no photo (fine as a preview on desktop, but on phone they become two identical "LL" tiles); the alert names its store with a monogram only |

## Verdict
This is the most CommerceHub-looking dashboard page: the pending stores are drawn as little shopfronts with their shutters down and "Opening soon", in their own face and colour, which is exactly the "signature move" Impeccable's Operate mode allows, and it works as a preview of what customers will see. The page also leads with the two things that need the operator. It drifts towards a generic "big number in a card" SaaS dashboard below that, with half-empty cards, decorative icons and all-time totals that never change day to day. For Alex the page answers "what needs me" but not "is the platform healthy today".

## What works
- Priority order is right: work first (stores to review, alerts), money second, ranking last. One marigold action on the page ("Review stores") ✓ Market Light.
- Pending stores as shuttered fronts with "Opening soon": on-brand, and a true preview of the store layer (allowed in Operate mode).
- Every money figure says what it includes ("What customers paid, with shipping and tax, minus refunds"; "Before Stripe's fees"; "Available and pending together"). Very good H10.
- "Where the sales went" splits the money into commission / paid out / still in balances with a stacked bar plus a text legend with values, so the bar is never the only carrier of meaning.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | "Sales volume" and "Commission earned (gross)" cards; review panel | Two ~265px cards carry one figure each, with an ~80px empty band under the number; the review panel is sized for four fronts and shows two, leaving its last third empty; the alerts panel has ~70px of empty mist above its card. Together ~400px of empty area above and around the fold. | Turn the two cards into one KPI strip: `grid grid-cols-2 lg:grid-cols-4 divide-x divide-kerb-line rtl:divide-x-reverse rounded-[14px] bg-white` with cells `p-5`, value `font-display text-3xl tabular-nums`, caption `text-sm text-dusk-ink` right under it (`mt-1`). Fill the other two cells with Orders (30 days) and Active stores. Let the review panel size to its content (`grid-cols-[repeat(auto-fill,minmax(200px,1fr))]` inside `lg:col-span-2`) and put the list's "Review stores" button at the inline end of the heading row. Drop the alerts panel's top gap (`gap-3` instead of a fixed height). Saves ~300px. |
| F2 | P2 | R2, H6 | Pending stores at 500px | The fronts shrink to 72px tiles showing only initials; Loom & Ladder and Little Lantern are both "LL" in the same teal. The operator can't tell them apart without reading the text. | Show the store's cover photo or logo in the tile when the store has one (`<Image className="size-16 rounded-[8px] object-cover" />`); for a store with no picture yet, keep the mini front but print the full name in the store face at `text-[11px] leading-tight` across the fascia instead of initials. |
| F3 | P2 | H4, DESIGN.md (no identical bordered cards; Awning Mist only on the awning) | Containers | Night Ink panel, Awning Mist panel holding a white card, white bordered 20px-radius cards, pavement cards nested inside a white card. Cards inside cards and five treatments on one page read as a template. Awning Mist is defined for the hero lede, not dashboard panels. | Two treatments only: work blocks (things to act on) on `bg-night-ink text-white rounded-[14px]`, everything else as plain sections on pavement with a 2px Night Ink top rule (`border-t-2 border-night-ink pt-4`) like the vendor tables. Remove the inner card in Alerts (render the urgent alert as a row: icon, sentence, store) and the pavement fill around each Top-stores item. |
| F4 | P3 | DESIGN.md Buttons/Cards ("no icons that only decorate") | KPI cards | A banknote icon and a percent icon sit at the end of the card titles; they carry no meaning the title doesn't. | Remove them (`<Icon aria-hidden>` → delete), or keep icons only on the nav. |
| F5 | P2 | H1, H7, mode-operate | "Sales volume", "Commission" | All-time totals since November with no range, no comparison and no "as of" time. They will hardly move from one day to the next, so the page can't tell the operator whether today is normal. Impeccable Operate: a headline number that moves over time shows its recent history. | Add a range pill (`Last 7 / 30 / 90 days / All time`, line-small select, default 30 days), a 30-day sparkline under each value (`<svg className="h-10 w-full text-awning-cobalt" aria-hidden>`), a change line ("+12% vs previous 30 days", `text-sm text-dusk-ink`), and "Updated 18:17" in the header row. |
| F6 | P2 | H4, H8 | "Top stores" | Ranks 1–3 are tall vertical cards with a ~210px photo; ranks 4–5 are wide horizontal cards with a small photo. Two layouts for one ranked list, and ~520px for five rows of data. | Make it a ranked table/list: one row per store, `grid grid-cols-[2rem_56px_1fr_auto_auto] items-center gap-4 py-3 border-b border-kerb-line`: rank, 56px cover photo (`rounded-[8px] object-cover`), name (link), sales, commission, with the share bar under the name (`h-1.5`). Show 10 rows in ~560px; keeps R2's photo. |
| F7 | P2 | H7, H1 | "Open alerts" | Only the most urgent of five alerts is shown; the other four need a page change. | List the top three as compact rows (icon by type, one-line sentence, store monogram, age) with "Open alerts (5)" as the line button. |
| F8 | P3 | WCAG 2.4.4 | Pending-store links | Each link's name is the whole card ("Loom & Ladder Loom & Ladder goods made in small runs. Sent Dec 10"): the name twice. | `aria-label={`${store.name}, sent ${date}`}` on the link, `aria-hidden` on the drawn front (its name is decorative there). |
| F9 | P2 | R1 | 500px | The page runs to ~2,900px: the two KPI cards (~230px each), the stacked bar block (~240px) and five ~95px store cards stack one by one. | With F1 the KPI strip becomes a 2×2 grid at phone width (`grid-cols-2`); with F6 the Top stores become 64px rows. |
| F10 | P3 | H2 | Review panel desktop | The description under each front is cut to "Loom & Ladder goods made in…" while there is empty room beside it. | `line-clamp-2` instead of a one-line truncate, or widen the item (see F1). |

## Arabic / RTL
- Mirrors correctly: rail on the right, logo at the start without mirroring, panels swap, fronts read right to left, the stacked bar starts at the right, "اعرض كل المتاجر" at the inline end ✓. Lalezar title, Readex Pro text, no tracking ✓. Western digits and Arabic month names ("10 ديسمبر") ✓.
- Money is right here: "1,410.01 US$", "‏87.96 US$" with an RLM before the amount ✓ (better than the vendor overview, where amounts scrambled to "$US").
- The alert sentence keeps the customer name in Latin inside Arabic and reads correctly ✓.
- Vendor descriptions are English inside an RTL card and are cut at the wrong end ("…Loom & Ladder goods made in" with the ellipsis on the left). Give vendor text `dir="auto"` (DESIGN.md: vendor content in its own direction) so it truncates at its own end.
- No overflow at 1440px.

## Mobile (500px)
- Single column; the review panel becomes a list of mini fronts with name, description and date, then a full-width marigold "Review stores" ✓.
- Shell: see S3 (logo lost) and S4.
- The first screen shows only the review panel and half the alerts panel; KPIs start ~1,100px down (F9).
