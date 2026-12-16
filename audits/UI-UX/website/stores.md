# All stores — `/{locale}/stores`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/stores (and `/ar/stores`, `/en/stores?category=garden`) · **Viewports:** 1440×900, 500×900 · **Mode:** Browse (directory) · **Method:** see `../METHOD.md`

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Live count "1 of 6 stores is in Garden" and a selected chip state; current chip not exposed to assistive tech (F7) |
| H2 Match system / real world | 3 | Plain labels; "Every store on the street" is clear with the lede |
| H3 User control and freedom | 3 | "All stores" chip resets the filter; switching language drops the active filter (F6) |
| H4 Consistency and standards | 2 | Store rows have no picture while every product card on the site has one; category chips stay English on `/ar` (F1, F4) |
| H5 Error prevention | 3 | Nothing destructive; each row has one clear "Visit" |
| H6 Recognition rather than recall | 2 | A shopper has to read a one-line description to know what a store sells; no photo, no sample products (F1) |
| H7 Flexibility and efficiency | 3 | Category chips are fast; no search-within-stores or sort, acceptable at 6 stores |
| H8 Aesthetic and minimalist design | 2 | Wide empty middle column on every row; empty band before the footer, bigger when filtered (F2, F3) |
| H9 Error recovery | 3 | A filter with one store still shows a count; an empty category state was not reachable to check |
| H10 Help and documentation | n/a | Directory page |
| **Total** | **24/36 (67%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Landmarks, skip link, labelled filter nav, `status` for the count, "Visit ⁨Store⁩" names carry the store; current chip has no `aria-current` in the tree (F7); pale posts (Salt Lane, Moss & Mortar) are decorative so contrast is fine |
| Performance | 4 | Text-only rows, six store faces; renders instantly |
| Theming | 3 | Two Layers kept (store face + `tx` + post only on the row); English category labels on `/ar` break Equal Languages (F4) |
| Responsive | 3 | Rows reflow well at 500px; chips wrap to two lines; "Visit" stays at row end |
| Implementation integrity | 3 | Matches DESIGN.md's directory spec closely, which is the problem for R2 |
| **Total** | **16/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Partial** – the list itself is dense, but each desktop row has ~300px of empty middle, and the end of the list leaves a ~110px band (≈250px when a filter shows one store) before the footer |
| R2 – photos on product and store cards | **Fail** – store rows have no photo at all (name, description, count, "Visit" only) |

## Verdict
Unmistakably CommerceHub: the store names in their own faces make a lovely type specimen and read as a real street directory. But as a page for *choosing where to shop* it is too abstract: with no store photo and no glimpse of products, the directory sells typography, not stores. This is where R2 overrides DESIGN.md's "type specimen, not a card grid" spec.

## What works
- Store names in their own face, weight and `tx` colour, with a 10px post in `c` – the Own Type Rule done exactly right and very scannable.
- Category chips with a live, exact count ("1 of 6 stores is in Garden") – good system status and good copy.
- "Visit ⁨Copper Kettle⁩" accessible names and `<bdi>`-wrapped store names; one line button per row, no marigold competition.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R2, H6, H4 | Every store row | No photo. A shopper can't see what a store sells or what it looks like; products elsewhere have photos, stores don't. **R2 overrides DESIGN.md's text-only directory.** | Turn each row into `grid grid-cols-[auto_1fr_auto] items-center gap-6` with a `next/image` cover at the start: `<Image src={store.coverUrl} width={160} height={112} className="h-28 w-40 rounded-[14px] object-cover" alt="" />`, then name + description, then "Visit". Optionally add a strip of 3 product thumbnails (`flex gap-2`, `size-14 rounded-[6px] object-cover`) under the description. Fallback when no cover: a `bg-[var(--store-tint)]` box with the category icon in `tx`. Keep the 10px post on the photo's start edge (`border-s-[10px] border-[var(--store-c)]`). **The data and a component already exist:** the suspended-store page (`/en/s/rusty-spoke`, "Open on the street") shows every store as a shopfront card with a cover photo and alt text ("Folded wool knitwear"…). Reuse that card (or its `coverUrl`) here. |
| F2 | P2 | R1, H8 | Desktop rows (name / description columns) | The name column and description column are far apart: ~300px of empty pavement between "Northwind Knits" and its description on every row. | Once photos are added (F1) use `grid-cols-[10rem_minmax(0,22rem)_1fr_auto]` so description sits right after the name, or stack name over description in one column (`flex flex-col gap-1`) and use the freed width for the product thumbnails. |
| F3 | P2 | R1 | End of list → footer | ~110px empty band after the last row; with one store filtered (Garden) it grows to ~250px of empty pavement. **R1 overrides the 112px section spacing.** | Reduce `<main>` bottom padding to `pb-16` (64px) desktop / `pb-12` phone; on a filtered view with ≤2 results add a short "Other stores on the street" row of the remaining store photos (small, `grid grid-cols-5 gap-3`) to fill and give a next step. |
| F4 | P1 | Equal Languages | `/ar/stores` category chips | Chips read "Clothing", "Food and drink", "Home and kitchen", "Stationery", "Electronics", "Garden" in English on the Arabic page. | Move category labels into `messages/ar.json` / `en.json` under `categories.{slug}` and render `t(\`categories.${slug}\`)`; never render the DB label directly. |
| F5 | P3 | H8 | Page head | The lede ("Each store sets its own color, type and logo. The CommerceHub team reviews every store…") speaks to sellers, not shoppers. | Swap to a shopper line, e.g. "Six independent stores. Pick one to walk in, or search every store at once." with an inline cobalt link to `/search`. |
| F6 | P2 | H3 | Language switch | Switching EN ↔ عربي drops `?category=…` (link goes to the bare `/ar/stores`). | Build the switch href from `usePathname()` + `useSearchParams()`: `` `/${other}${pathWithoutLocale}${search ? `?${search}` : ''}` ``. |
| F7 | P2 | WCAG 4.1.2 | Category chip nav | The selected chip is only shown visually (filled Night Ink); no `aria-current` appears in the accessibility tree. | Add `aria-current={active ? 'page' : undefined}` to the active chip `<Link>`. |
| F8 | P3 | H7 | Filter bar | No sort or search for stores; fine at 6 stores, will not scale. | When there are >12 stores, add a small search field (`h-11 rounded-full ps-4`) beside the chips filtering by name client-side. |

## Arabic / RTL
- Mirrors correctly: heading block at the right, chips start at the right with "كل المتاجر" first, count on the left, post on the right of each row, "زُر" buttons on the left ✓.
- Arabic headline in Lalezar with no tracking ✓; product counts use Western digits ("12 منتجًا") ✓.
- Category chips are English (F4). Store descriptions are vendor English, shown right-aligned; acceptable as vendor content, but wrap them in `dir="auto"` so the block aligns to the start of its own text.
- Cart link's accessible name reads "السلة، فيها لا قطع" – unnatural Arabic; use "السلة فارغة" for 0 and the pluralised count otherwise.
- No overflow seen at 1440px.

## Mobile (500px)
- Rows stack name over description with "Visit" at the end – clean and dense ✓.
- Chips wrap to two rows; the count drops to its own line – fine.
- With photos added (F1), use a 64×64 thumbnail at the row start (`size-16 rounded-[10px]`) to keep rows compact.
- ~60px empty band before the footer; trim with `pb-12`.
