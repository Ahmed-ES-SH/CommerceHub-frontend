# Seller overview — `/{locale}/vendor`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/vendor (and `/ar/vendor`) · **Viewports:** 1440×900, 500×900 · **Mode:** Operate (seller dashboard) · **Method:** see `../METHOD.md` · **Personas:** Alex (power user), Sam (screen reader / keyboard)

Looked only: the page opened without sign-in on sample data (store "Copper Kettle"). Nothing was pressed except opening and closing the phone menu.

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | "1 order ready to prepare" banner and balance up top; the dashboard's "today" is frozen at Saturday, Dec 12 (F11) |
| H2 Match system / real world | 3 | Plain seller words ("Ready to be paid out", "Each sale stays on hold for 7 days"); the bar shows "Sign in" beside the store name (F9) |
| H3 User control and freedom | 3 | Every block has a "See …" link out; nothing to undo here |
| H4 Consistency and standards | 2 | Every status pill looks the same whether it's good or needs action (F4); two different card treatments for Available / Pending (F6) |
| H5 Error prevention | 3 | Read-only page; "Sold out" is flagged in Error Brick with an icon |
| H6 Recognition rather than recall | 2 | Best sellers and Low stock are names only, no photos (F2); status counts aren't links (F5) |
| H7 Flexibility and efficiency | 2 | No date range on revenue, no trend, counts and low-stock rows don't jump to the filtered list (F5, F7) |
| H8 Aesthetic and minimalist design | 3 | Dense and calm; large page title, tall balance cards and a one-line banner waste ~250px above the fold (F1, F3) |
| H9 Error recovery | n/a | No error state on this page |
| H10 Help and documentation | 2 | "Pending" explains the 7-day hold well; nothing explains what "ready to prepare" means or where payouts go |
| **Total** | **23/36 (64%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled regions, real `<table>` with headers, status pills carry icon + text (not colour only), skip link; `aria-current` on the side nav not verified |
| Performance | 3 | Fast render; five small order thumbnails only |
| Theming | 3 | Platform layer only, pill controls, Kerb Line under the bar ✓; white bordered card and Awning Mist banner drift slightly (F6, F3) |
| Responsive | 3 | Table becomes a list of order cards at 500px ✓, but the logo disappears from the bar and the order photos are dropped (F8, F10) |
| Implementation integrity | 3 | Coherent shell shared by all seller pages; small drifts only |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the body is dense, but the 64px display title, a 90px banner for one sentence and two 150px balance cards push "Your store in numbers" to ~590px down; the revenue column is half empty |
| R2 – photos on product and store cards | **Partial** – Recent orders rows show the product photo ✓; Best sellers and Low stock list products with no photo; the phone order cards drop the photo |

## Verdict
Reads as a working seller tool first, which is right for Operate mode: Night Ink side rail, pavement work area, one marigold "Add product", tabular money. It is only lightly CommerceHub (the logo and the Anybody title carry the brand). For Alex the page answers "what needs me today" well but every number is a dead end: nothing links to the filtered orders or products it summarises. For Sam the structure is good (regions, headings, a real table, status text beside icons).

## What works
- The page leads with action: "You have 1 order ready to prepare" + "See order", then money, then numbers, then recent orders. Good priority order for a seller.
- Status pills pair a line icon with text (clock = waiting, check = confirmed, truck = shipped), so meaning never relies on colour. Exactly R2's "icons for simple items".
- Recent orders table: product photo thumbnail at the row start, order number as the link, right-aligned tabular totals, 2px Night Ink top rule. Clean and scannable.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P2 | R1, H8 | Page header (shared by all seller pages) | "Overview" is set in the display face at ~64px with the date under it; the header takes ~120px before any content. In a tool, the title only labels the page. | Use a dashboard title step: `font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-none` and put the date inline at the end (`flex items-baseline gap-3`, date `text-sm text-dusk-ink`). Keep "Add product" on the same row (`flex justify-between items-center`). Saves ~50px on every seller page. |
| F2 | P1 | R2, H6 | "Best sellers" and "Low stock" lists | Products are shown as bare names. The seller recognises products by their photo, and "Pasta plates, pair" vs "Dinner plates, set of 4" are easy to confuse. | Add a 40px thumbnail at each row start: `<Image src={p.photo} width={40} height={40} alt="" className="size-10 rounded-[8px] object-cover" />` inside `flex items-center gap-3`. Fall back to the store `tint` with a simple box icon when there is no photo. Make each row a link to `/vendor/products/{id}`. |
| F3 | P2 | R1, H8, Two Layers | "1 order ready to prepare" banner | A 90px-tall Awning Mist block holds one sentence at the start and "See order" ~1,000px away at the end. Awning Mist is defined for the awning's lede, not dashboard notices. | Make it a compact row: `flex items-center gap-4 rounded-full border border-kerb-line bg-white px-5 py-3` with a small box icon, the sentence, and "See order" as a line-small button right after the text (`ms-auto` only below `md`). Height ~52px. |
| F4 | P2 | H4, H1 | Status pills (Orders by status, Recent orders) | Every pill is the same white outline whether the order is fine (Paid, Shipped) or needs the seller (Waiting for payment, Not started). Scanning for what needs action means reading every pill. Muted pills (Expired, Cancelled, Refunded) are lighter but not distinct. | Keep icon + text, add a quiet fill only for states that need action: `data-tone="attention"` → `bg-marigold/25 border-marigold-deep`, `"done"` → `bg-white`, `"ended"` → `bg-pavement-deep text-dusk-ink border-transparent`. One `StatusPill` component with a `tone` map, used on every seller page. |
| F5 | P2 | H7 | "Orders by status" counts, "Low stock" rows | The counts (1 waiting, 7 confirmed…) and low-stock products are plain text. The obvious next click (see those orders / restock that product) doesn't exist. | Wrap each status row in `<Link href={`/vendor/orders?status=${s}`}>` with `hover:bg-white rounded-full`; link low-stock rows to the product's edit page with the stock field focused (`#stock`). |
| F6 | P3 | DESIGN.md (no identical bordered cards), Theming | Balance cards | "Available" is a Night Ink panel, "Pending" a white card with a 1px border and 20px radius; each ~150px tall for one number and one sentence. Two treatments for two halves of the same fact. | Put both in one strip: `grid grid-cols-2 divide-x divide-kerb-line rounded-[14px] bg-white` (use `divide-x` with `rtl:divide-x-reverse`), each half `p-5`, amounts in `font-display text-3xl`. Keep Night Ink only if Available is the single thing to act on (then add a "Request payout" line button there). Saves ~60px. |
| F7 | P2 | H7, mode-operate | "Revenue, last 30 days" | One number, no comparison or trend, and the column is half empty under it. Impeccable's Operate rule: a headline number that moves over time shows its recent history. | Fill the empty space with a 30-day sparkline (`<svg className="h-12 w-full text-awning-cobalt">`, one path, no axes) and a change line ("+12% vs previous 30 days", `text-sm text-dusk-ink`). Add a small range select (7 / 30 / 90 days) as a line-small pill. |
| F8 | P2 | DESIGN.md Logo, H4 | Top bar at 500px (all seller pages) | Below ~560px the logo disappears; the bar shows only the menu button, "Copper Kettle" and an account icon. DESIGN.md asks for the mark alone (48px) on phones. | In the dashboard bar render `<SiteLogo variant="mark" className="h-12 w-auto md:hidden" />` after the menu button, and the full logo `hidden md:block`. |
| F9 | P2 | H2, H1 | Top bar "Sign in" pill (all seller pages) | The bar names the store ("Copper Kettle") as if a seller is signed in, and also offers "Sign in". In the public demo this reads as broken. | While the dashboards are public, replace the pill with a small `Demo store` tag (`rounded-full bg-pavement-deep px-3 h-8 text-sm`) and an account menu with "Sign in"; when signed in, show the account menu only. |
| F10 | P2 | R2 | Recent orders at 500px | The desktop rows have product photos; the phone order cards drop them, so the list is text only. | Keep the thumbnail in the card: `grid grid-cols-[48px_1fr] gap-3`, image `size-12 rounded-[8px] object-cover` in the first column. |
| F11 | P3 | H1 | Page date | The date reads "Saturday, Dec 12" on Dec 15. Fine for frozen sample data, but it looks like a stale dashboard. | Either show today's date, or label sample data: "Sample data from Dec 12" (`text-dusk-ink`). |
| F12 | P3 | H2, Equal Languages | Side nav "Landing page" | English says "Landing page" (marketing jargon); Arabic says «صفحة المتجر» (store page). The two languages name the item differently. | Rename the English key to "Store page" (or "Storefront") so both languages say the same thing. |

## Arabic / RTL
- Mirrors correctly: side nav on the right, page title and "أضِف منتجًا" swap ends, balance cards and the four "numbers" columns read right to left, table columns start from the right ✓. Western digits throughout (12 ديسمبر, 7, 2) ✓. Readex Pro body, Lalezar-style title, no tracking seen ✓.
- **Money is scrambled (P1, all seller pages):** amounts render as "$US 20.00" instead of "20.00 US$". The `$` is a neutral character and drifts to the far end in an RTL line. Wrap each formatted amount in `<bdi dir="ltr">` (or `<span dir="ltr" className="tabular-nums">`) inside the shared `Money` component.
- **Product name + variant joined with an Arabic comma:** "Bud vase, Rust" becomes «Bud vase، Rust» and displays as "Rust ،Bud vase". Don't localise the separator inside vendor content; render `<bdi>{name}, {variant}</bdi>` or show the variant on its own line.
- Best sellers: "Speckled stoneware mug" wraps to two lines in its column in Arabic (column too narrow); give the numbers grid `grid-cols-[1.2fr_1fr_1.2fr_1.2fr]`.
- No overflow at 1440px.

## Mobile (500px)
- Side nav becomes a Menu button and a Night Ink drawer with the same items, "View store" and the language link ✓; Esc closes it ✓. The drawer repeats "Dashboard navigation" as a visible paragraph under its "Menu" heading; drop it (keep it as the nav's `aria-label`).
- "Add product" goes full width ✓.
- The balance cards stack to ~330px together and the numbers stack into one long column: the first order appears ~1,000px down. With F1, F3 and F6 the first screen would reach "Your store in numbers".
- Order cards: order number + date, total at the end, customer, then three labelled pills ✓; photos dropped (F10).
