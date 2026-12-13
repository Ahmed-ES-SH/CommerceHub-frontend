# Brief 2: Product page

Screen W1 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for one page, nothing more:**

1. Product page

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the same Stitch project as the Cart ("CommerceHub website"), with `DESIGN.md` already imported.
2. Attach one screenshot of the built storefront: start the app, open `/en/s/northwind-knits`, and capture the top of the page.

## Prompt: Product page

```text
Design a Product page for CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the header and footer from the Cart page in this project. The attached screenshot shows a store's front.

GOAL
The shopper looks at one product, picks its options and adds it to that store's bag.

LOOK: RICH AND FULL
- The page feels like a lively shopping street: bold color bands, real product photos and large type. It must never look like a plain form on a grey background.
- Every image is a realistic, well-lit product photo that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in solid color areas or white panels with 16px corners, standing on a 12px #1b1a3a bar. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px. No empty area is taller than 96px. Columns side by side end at about the same height.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

1. BREADCRUMB
The street > Northwind Knits > Merino hoodie. Links are #2234c9.

2. THE SHOP WINDOW, full content width
An 80px name band in #0f766e with "Northwind Knits" in large white Zilla Slab, "Merino knitwear, made in small runs." beside it, and "Visit store" as a white outlined pill. Below, a window in #d5ece8 with 12px #0f766e side frames, standing on a 12px #1b1a3a bar. Two columns fill it edge to edge:
- Left, 600px: a large square photo of a folded moss green wool hoodie, and a row of four thumbnails under it: front, hood, knit close-up, worn by a person. The first is selected.
- Right, a white panel as tall as the photos:
  - "Knitwear", then "Merino hoodie" very large in Zilla Slab, #0e6f67
  - "$64.00" very large, "$78.00" crossed out, "excl. tax"
  - "A midweight merino hoodie with a deep hood and a kangaroo pocket."
  - Color, as text pills: Oat, Moss (selected), Charcoal
  - Size, as text pills: S, M (selected), L, XL (sold out, crossed out)
  - "In stock" with a check icon
  - Quantity stepper and a wide #ffc531 pill "Add to bag"
  - A #d5ece8 strip with a small Northwind Knits bag drawing: "This goes in your Northwind Knits bag and is paid on its own."
Selected pills are #1b1a3a with white text.

3. TWO PANELS SIDE BY SIDE
- "Description", white panel: "A midweight merino hoodie with a deep hood and a kangaroo pocket. Knit in small runs, so a color may not come back." Beside the text, a large close-up photo of the knit.
- "How this bag works", solid #1b1a3a panel with white text and three rows, each with a large icon: "Packed by Northwind Knits", "Paid on its own, apart from your other bags", "Shipping is $15.00, free from $300.00"

4. "MORE FROM NORTHWIND KNITS", with a link "See all 12 products"
Four product cards in a row. Each has a large square photo on #d5ece8 with a 10px #0f766e band on top, the name, the price with "excl. tax", and an outlined "Add" pill:
- Ribbed wool beanie, $28.00
- Lambswool scarf, $36.00
- Cable-knit cardigan, $88.00
- Wool throw blanket, $96.00, old price $110.00 crossed out

DO NOT ADD
Reviews, ratings, wishlist, share buttons, "Buy now", payment icons, delivery dates, color circles, "Sale" badges, products from other stores, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel, make photos and numbers about 30% larger, and reduce the space between sections to 56px.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit product photo that fills its frame.` |
| Columns end at different heights | `Make the columns in each row end at the same height by enlarging the photos and spacing the content evenly. Do not leave blank space at the bottom.` |
| Color circles appear | `Replace the color circles with text pills: Oat, Moss, Charcoal.` |
| Products from other stores appear | `"More from Northwind Knits" shows only Northwind Knits products: beanie, scarf, cardigan and throw blanket.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The page looks full: color areas, panels and photos, with no large blank spaces
- [ ] Every image is a real-looking photo
- [ ] The store's name is clear at the top, with a way to visit the store
- [ ] Colors are text pills, not circles
- [ ] "Add to bag" is the only marigold button
- [ ] All four products at the bottom are from the same store

## Save the result

Export the HTML to:

- `screens/website_screens/product/code.html`
