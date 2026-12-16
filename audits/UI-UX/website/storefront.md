# Storefront — `/{locale}/s/{store}`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/s/copper-kettle (and `/ar/s/copper-kettle`, the suspended state `/en/s/rusty-spoke`) · **Viewports:** 1440×900, 500×900 · **Mode:** Persuade + browse (one store) · **Method:** see `../METHOD.md`

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | Product count, "Showing 14 products", pressed state on shelf chips, "Sold out" disabled button |
| H2 Match system / real world | 3 | The store speaks in its own voice; "seconds" is explained in the FAQ |
| H3 User control and freedom | 3 | Breadcrumb "The street › Copper Kettle"; filter chips reset with "All" |
| H4 Consistency and standards | 2 | Two different category controls ("What we make" links with `?category=` vs "The whole shelf" buttons); "See the seconds" opens all mugs; every card repeats the "Copper Kettle" tag on its own store page (F3, F5, F6) |
| H5 Error prevention | 3 | "Choose options" for the variant product; "Sold out" disabled; newsletter consent checkbox is separate and unticked |
| H6 Recognition rather than recall | 3 | Category tiles with photos and counts |
| H7 Flexibility and efficiency | 2 | No sort, no in-store search; the full product grid sits ~3,000px down, after five story sections (F1) |
| H8 Aesthetic and minimalist design | 2 | 700px banner photo, an orange FAQ panel with two silhouette icons, plinths of empty tint and 112px gaps: long and airy for a shop (F1, F2, F4) |
| H9 Error recovery | 3 | Suspended-store page is a model empty/error state: explains, offers every open store, covers orders/cart |
| H10 Help and documentation | 4 | FAQ answers the real questions (dishwasher, seconds, shipping) |
| **Total** | **28/40 (70%)** | **Good** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Landmarks, breadcrumb `nav`, FAQ uses `aria-expanded` + region, filter chips use `aria-pressed`, labelled email field and consent checkbox; chip names run the count into the word ("Mugs and cups5") (F9); store-tag link names include the category word |
| Performance | 3 | ~25 photos incl. a full-width banner; lazy loading works (images fill on scroll); banner size not verified |
| Theming | 3 | Store layer leads (face, `c`, `tint`) as DESIGN.md's "Storefront pages" says; FAQ panel uses flat icon silhouettes as decoration (F4) |
| Responsive | 3 | Stacks cleanly at 500px; 2-column grid; plinth row scrolls sideways |
| Implementation integrity | 3 | Header front matches DESIGN.md; story sections are well built but ordered for a brand site, not a shop |
| **Total** | **15/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Fail** – banner + five story/FAQ sections before the full product grid; 112px section gaps; empty glass in the header window and empty tint around the "Fresh from the kiln" plinths |
| R2 – photos on product and store cards | **Pass** – every product card and category tile has a photo · **Partial** – the store's own header window shows four category line icons where a store photo would sell better; the FAQ panel uses large icon silhouettes as art |

## Verdict
This is a real shop with a real voice: the store's face, colour and copy lead, and the platform stays a thin frame (header, breadcrumb, "Demo store and stock"). The problem is order and density: it reads as a brand story first and a shop second. A shopper who came to buy scrolls past a 700px photo, three story blocks and an FAQ before reaching "The whole shelf".

## What works
- The store header is the open front from Home (fascia, glass, kerb), so the shopper knows they walked into *this* window – strong continuity.
- "What we make" category tiles with photos and counts, and "The whole shelf" grid with photos, prices, "excl. tax", "Sold out" and "Choose options" – R2 done right.
- The suspended-store page (`/s/rusty-spoke`) is excellent: honest headline, one marigold "See every store", six open stores as **photo** shopfront cards, and a clear "If you already shopped here" block.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H7, H8 | Page order | Products start only after: header window → 700px banner → "Made on the wheel" → "What we make" → seconds band → "From clay to cup" → FAQ → plinths. The full grid is ~3,000px down at 1440px and ~4 screens down at 500px. | Reorder in the storefront template: header → "What we make" tiles → **The whole shelf** grid → seconds band → story ("Made on the wheel" + "From clay to cup" + "Two potters" merged into one two-column block) → FAQ → newsletter. Let vendors reorder blocks, but default products to second. |
| F2 | P1 | R1 | "Made on the wheel" banner | Full-width photo ~700px tall, then a heading and a 2-line paragraph with ~300px of empty pavement between them. **R1 overrides DESIGN.md spacing.** | Cap the banner: `aspect-[21/8] max-h-[420px] object-cover` (phone `aspect-[4/3]`), and put heading + text in one row under it with `grid md:grid-cols-[1fr_1fr] gap-8 mt-6`; or overlay the heading on the photo's lower start corner. |
| F3 | P2 | H4 | "What we make" vs "The whole shelf" | Category tiles are links to `?category=mugs-and-cups`, while the shelf uses in-page toggle buttons; two controls for the same filter. Check whether the link actually pre-selects the shelf chip and scrolls to it. | Make the tiles set the same state: `<Link href={{ query: { category } , hash: 'shelf' }} scroll>` and have the shelf read `searchParams.category` as its initial pressed chip. |
| F4 | P2 | R2, R1 | "Questions we hear a lot" | The start column is a solid orange panel holding two flat mug/plate silhouettes – a large decorative icon block (~420×420px) with no content. | Replace with a product or studio photo (`next/image`, `object-cover rounded-[14px]`) or remove it and let the FAQ run full width in two columns (`md:columns-2 gap-8`). |
| F5 | P2 | H4, H2 | Seconds band | "See the seconds" goes to `?category=mugs-and-cups` (all five mugs), not to the seconds product(s). | Add a `seconds` tag/collection and link `?tag=seconds`, or link straight to the seconds product when there is only one. |
| F6 | P3 | H8 | Shelf cards | On the store's own page every card carries a "Copper Kettle" tag; it is noise here (DESIGN.md's store tag is for cross-store grids). | Add a `showStoreTag={false}` prop to `ProductCard` on storefront pages; keep the 10px `c` band on the well. |
| F7 | P2 | R1 | "Fresh from the kiln" plinths | 100px photos stand on tall empty `tint` blocks; each plinth is ~230×300px for a small photo and a tag. | Raise plinth photos to `size-36` (144px) and cut the stepped block height by half (`h-16`, `h-24`, `h-20`), or drop the plinths here and show 4 normal product cards (the shelf grid already does that job). |
| F8 | P2 | R2, H8 | Header window glass | The window shows the description plus four category line icons and ~150px of empty glass. | Show a strip of the store's 3–4 newest product photos (52–72px, `ring-[3px] ring-white`) where the icons sit, or the store cover photo at the inline end of the glass. |
| F9 | P3 | WCAG 2.5.3 / 1.3.1 | Shelf filter chips | Accessible names read "Mugs and cups5", "All14" (count glued to the word). | Render the count as `<span className="ms-1.5 tabular-nums" aria-hidden>5</span>` and add `aria-label={\`${label}, ${count} products\`}` to the button. |
| F10 | P2 | Equal Languages | `/ar` store content | All store-authored sections (banner heading, "What we make", FAQ, "The whole shelf", "Sign me up", "See the seconds") stay English on `/ar`, while platform strings are Arabic. Buttons inside a form in another language are especially jarring. | Give vendor content fields per locale (`title_en`, `title_ar`) with fallback; at minimum translate platform-owned labels ("What we make", "The whole shelf", "Sign me up", FAQ heading) through `messages/*.json` and let the vendor override them. |
| F11 | P3 | H8 | Header window lede | "14 products" appears in the fascia and again at the start of the lede. | Drop it from the lede: "What you add here packs into its own Copper Kettle bag and checks out on its own." |
| F12 | P3 | R1 | Suspended store | The shutter block ("Store unavailable") is ~230px tall of slats above the store cards. | Reduce to `h-40` and keep the label; the open-store cards are the useful part. |

## Arabic / RTL
- Mirrors correctly: fascia name on the right and count on the left, header icons mirror order, breadcrumb "الشارع › Copper Kettle" at the right, "Demo store" note on the left ✓.
- Store name stays in its own face (Big Shoulders) ✓; prices "26.00 US$" Western digits ✓; "نفدت الكمية" for sold out ✓.
- Bidi bug: the vendor description renders as ".Wheel-thrown mugs, bowls and plates" (full stop jumps to the start). Wrap vendor text in `<p dir="auto">` or `<bdi>`, as DESIGN.md requires.
- Vendor sections remain English (F10).
- No overflow at 1440px.

## Mobile (500px)
- Header collapses to logo, language, account icon, cart ✓; the store's header window keeps the fascia and drops one category icon ✓.
- The banner photo fills almost a full screen at 500px (~330px tall plus heading); the first product photo is ~4 screens down. Fix with F1/F2.
- Shelf grid is two columns with "Add" under the price ✓; plinth row scrolls sideways with the last plinth cut off and no scroll hint – add an inline-end fade (`[mask-image:linear-gradient(to_right,black_calc(100%-48px),transparent)] rtl:[mask-image:linear-gradient(to_left,black_calc(100%-48px),transparent)]`).
