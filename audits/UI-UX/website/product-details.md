# Product details — `/{locale}/s/{store}/products/{product}`

**URL checked:** https://commerce-hub-frontend-smoky.vercel.app/en/s/copper-kettle/products/ramen-bowl (and `/ar/…`) · **Viewports:** 1440×900, 500×900 · **Mode:** Decide + buy · **Method:** see `../METHOD.md`

## Scores

| Design Health (critique) | Score | Key issue |
|---|---|---|
| H1 Visibility of system status | 3 | "In stock", quantity as a live `status`, photo thumbnails `aria-pressed`; add-to-bag feedback (toast) not checked here |
| H2 Match system / real world | 3 | "Add to bag", "This goes in your Copper Kettle bag and is paid on its own" – clear multi-store wording |
| H3 User control and freedom | 3 | Full breadcrumb (street › store › product), "Visit store", quantity stepper with disabled minus at 1 |
| H4 Consistency and standards | 3 | One marigold action; store band matches the storefront; "More from" grid reuses the product card |
| H5 Error prevention | 3 | Minus disabled at 1; stock state shown before adding |
| H6 Recognition rather than recall | 2 | Second gallery photo (vases) is not this product, yet its alt says "Ramen bowl" (F3); no size/material facts to compare |
| H7 Flexibility and efficiency | 2 | On phones price and "Add to bag" are below the first screen with no sticky bar (F6) |
| H8 Aesthetic and minimalist design | 2 | ~250px of empty white in the buy box; a display-size "Description" heading for a one-line description (F1, F4) |
| H9 Error recovery | n/a | No error state reachable without submitting |
| H10 Help and documentation | 3 | "How this bag works" explains packing, separate payment and shipping threshold |
| **Total** | **24/36 (67%)** | **Acceptable** |

| Audit Health (audit) | Score | Key finding |
|---|---|---|
| Accessibility | 3 | Labelled stepper buttons, `status` for quantity, h1 is the product, breadcrumb nav; both gallery images and the description image have alt "Ramen bowl", one of them wrong (F3) |
| Performance | 3 | Large hero photo + 4 cards; fine |
| Theming | 3 | Store band, `tint` gallery frame and store-face product name follow the store layer; the "Description" and "How this bag works" headings switch to the platform's wide Anybody at display size, which fights the store face (F4) |
| Responsive | 2 | At 500px "More from" becomes one column of ~450px photos (other grids keep two); buy box under the fold (F6, F7) |
| Implementation integrity | 3 | Solid; DESIGN.md has no product-page spec, this one extends it sensibly |
| **Total** | **14/20** | **Good** |

| Your rules | Result |
|---|---|
| R1 – little empty white space | **Fail** – the buy box is as tall as the photo but holds content for only its top half; the description card is mostly heading |
| R2 – photos on product and store cards | **Pass** – large product photo, thumbnails, photo cards in "More from"; "How this bag works" uses small icons for simple facts (allowed by R2) |

## Verdict
Recognisably CommerceHub: the store band in Copper Kettle's colour and face, the `tint` frame, the "packed by Copper Kettle, paid on its own" story. The page is easy to use but thin: once you've seen the photo and price, there is little to help decide (no size, material, care), and the empty buy box makes that thinness visible.

## What works
- Clear buy box: product name in the store's face, price + "excl. tax", stock with icon, stepper, one marigold "Add to bag".
- The multi-store promise is stated exactly where it matters: "This goes in your Copper Kettle bag and is paid on its own" plus "How this bag works" with the shipping threshold.
- Three-level breadcrumb and a "Visit store" button keep the shopper oriented on the street.

## Findings

| ID | Sev | Rule | Where | What's wrong | Fix (Next.js + Tailwind) |
|---|---|---|---|---|---|
| F1 | P1 | R1, H8 | Buy box (desktop) | The white buy box stretches to the gallery height (~600px); content ends ~half-way, leaving ~250px of empty white above the bag note. | Don't stretch: `self-start` on the buy box (or `items-start` on the grid) and make it `lg:sticky lg:top-24`. Use the space for product facts: a `dl` with size, material, care, "Dishwasher safe" (`grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm`), and move the one-line description here under the price. |
| F2 | P2 | H8, visual hierarchy | Price | `$34.00` is ~16px bold under a ~56px product name; the price is the second thing a shopper looks for. | Price at `text-2xl font-bold tabular-nums` (≈1.5rem) with "excl. tax" inline after it (`ms-2 text-sm text-[#5a5878]`). |
| F3 | P1 | WCAG 1.1.1, H6 | Gallery photo 2 and the description image | The second photo shows grey vases, not the ramen bowl, and its alt text is "Ramen bowl"; the same unrelated photo is reused beside the description. Misleading for a buyer and for screen readers. | Fix the seed data (second photo of the bowl, e.g. side view). In code, give each image its own alt (`alt={image.alt ?? \`${name}, photo ${i+1}\`}`) and drop the description image when it duplicates a gallery photo. |
| F4 | P2 | R1, Two Layers, H8 | "Description" card | A display-size Anybody "Description" heading (platform face) dominates a one-line description; the card is ~170px for 9 words. | Fold the description into the buy box (F1), or make the heading `text-lg font-semibold` (title scale) in Familjen Grotesk. Keep Anybody for page-level headings only. |
| F5 | P3 | H8 | "How this bag works" | Night Ink panel with a display heading (two lines) for three short facts; heavier than the content. | Title-scale heading (`text-lg font-bold`), panel `p-6`; or render the three facts as a single row of small pills under "Add to bag". |
| F6 | P1 | H7, R1 | Mobile buy box | At 500px the photo + thumbnails fill the first screen; name, price and "Add to bag" start below the fold. | On `<lg`: put name + price above the gallery (`order-first`), make the gallery `aspect-[4/3]`, and add a sticky bottom bar `fixed inset-x-0 bottom-0 flex gap-3 p-3 bg-white border-t border-[#d3d6e3] lg:hidden` with price + "Add to bag". |
| F7 | P2 | R1, H4 | Mobile "More from Copper Kettle" | Grid drops to one column: four ~450px photos, ~2,000px of scroll; storefront and search keep two columns at the same width. | Use the shared grid classes: `grid grid-cols-2 gap-x-[14px] gap-y-[22px] lg:grid-cols-4`. |
| F8 | P3 | H8 | Store tag on "More from" cards | Every card repeats the "Copper Kettle" tag under a "More from Copper Kettle" heading. | `showStoreTag={false}` here (same as storefront F6). |
| F9 | P3 | H6 | Product facts | No dimensions, capacity, material or care info. | Add optional `specs` to the product model and render as a `dl` (see F1). |

## Arabic / RTL
- Mirrors correctly: breadcrumb starts at the right with chevrons pointing left, gallery on the right and buy box on the left, "زُر المتجر" at the inline end of the store band, stepper mirrors, prices "34.00 US$" with Western digits ✓.
- The product name ("Ramen bowl", vendor English) is aligned left inside the right-aligned buy box, while the category, price and stock line are right-aligned: the column has two alignments. Move the direction isolation inward: `<h1 className="text-start"><bdi>{name}</bdi></h1>` (the heading inherits `rtl` and aligns right; `<bdi>` still keeps the Latin name's punctuation correct) instead of `dir="auto"` on the `<h1>` itself.
- Store description in the band stays English (vendor content) – see storefront F10.
- No overflow at 1440px.

## Mobile (500px)
- Header collapses correctly; breadcrumb shortens to the store link only ✓.
- Gallery fills the first screen; buy box below (F6).
- "Description" and "How this bag works" stack full width; description image is dropped ✓ (good).
- "More from" one column (F7).
