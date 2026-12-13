# Brief 1: Cart

Screen C1 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for one page, nothing more:**

1. Cart

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Create a Stitch project called "CommerceHub website". Choose **web**, not mobile app.
2. Import `DESIGN.md` from the project root.
3. Attach two screenshots of the built home page (`/en`), taken while the app runs: the top, with the blue awning and the street of shopfronts, and the "Your cart, packed by store" section with products added from two or three stores. They show Stitch how full and colorful the pages should look.

## Prompt: Cart

```text
Design the Cart page for CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. The attached screenshot of the home page shows the awning, shopfronts and bags to reuse.

GOAL
The shopper reviews items and picks which store to check out. Each store is a separate order, paid separately.

LOOK: RICH AND FULL
- The page feels like a lively shopping street: bold color bands, real product photos and large type. It must never look like a plain form on a grey background.
- Every image is a realistic, well-lit product photo that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in solid color areas or white panels with 16px corners, standing on a 12px #1b1a3a bar. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px. No empty area is taller than 96px. Columns side by side end at about the same height.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

1. HEADER
64px bar, #1a2aa8. Logo, links Featured, Stores, Sell on CommerceHub. At the end: EN / عربي, Sign in, Cart with a #ffc531 badge showing 6.

2. AWNING, full page width
Vertical stripes of #2234c9 and #2b3fd8 with a scalloped bottom edge. On it in white: large heading "Your cart", and "Three stores packed a bag for you. Check out one bag at a time."

3. THREE SHOP WINDOWS, stacked
Each store is a full-width shop window: a 64px name band in the store's color with the store name in its own font and "Visit store" as an outlined pill. Below it, a window in the store's light tint with side frames in the store's color, standing on a 12px #1b1a3a bar. Inside the window, three columns:
- Left, 200px: a large flat paper bag in the store's color with the store name printed on it and product shapes peeking out of the top
- Middle: a white panel with one row per item: 112px photo, name, option, unit price with "excl. tax", quantity stepper, line total, "Remove"
- Right, 260px: a white panel with "Subtotal", the amount in very large type, "excl. tax and shipping", a thin bar filled in the store's color with the free shipping text, a full-width outlined "Check out" pill, and "You'll sign in first."

Copper Kettle: #c8461e, white text, tint #fbe1d6, font Big Shoulders Display. Subtotal $86.00. "$214.00 more for free shipping"
- Speckled stoneware mug, 350 ml, $26.00, quantity 2, $52.00
- Ramen bowl, 1 L, $34.00, quantity 1, $34.00
Northwind Knits: #0f766e, white text, tint #d5ece8, font Zilla Slab. Subtotal $92.00. "$208.00 more for free shipping"
- Merino hoodie, Size: M, $64.00, old price $78.00 crossed out, quantity 1, $64.00
- Ribbed wool beanie, Color: Oat, $28.00, quantity 1, $28.00
Salt Lane Tea: #c9e4ca, dark text #1c3b22, tint #e8f3e8, font Young Serif. Subtotal $18.00. "$282.00 more for free shipping"
- Sencha, 100 g tin, $18.00, quantity 1, $18.00

4. "MORE FRONTS ON THE STREET"
Three smaller shopfronts side by side on one long #1b1a3a bar. Each has a name band, a tinted window with two product photos, one line of text and a "Visit" pill:
- Paper & Pine, #2e3a59, "Notebooks, pens and desk goods."
- Byte Bazaar, #7c3aed, "Cables, chargers and desk tech."
- Moss & Mortar, #f4b6c2 with dark text #4a1b28, "Houseplants in handmade clay pots."

5. FOOTER
#1b1a3a band: "CommerceHub is a portfolio demo. Payments run in Stripe test mode, and demo data resets every night."

DO NOT ADD
A total across stores, "Check out all", tax amounts, coupon fields, reviews, wishlist, drop shadows, gradients, all-caps labels, arrows on buttons.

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
| A combined total appears | `Remove the combined total. Each store shows only its own subtotal.` |
| Store colors spread to buttons | `Use store colors only on the name bands, window frames, bags and shipping bars. Buttons and text stay #1b1a3a.` |
| All store names use one font | `Print each store name in its own font: Copper Kettle in Big Shoulders Display, Northwind Knits in Zilla Slab, Salt Lane Tea in Young Serif.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The page looks full: color areas, panels and photos, with no large blank spaces
- [ ] Every image is a real-looking photo
- [ ] Three stores, each with its own subtotal and its own "Check out"
- [ ] No total across stores anywhere
- [ ] Subtotals are $86.00, $92.00 and $18.00, and the header count is 6
- [ ] Every item price says "excl. tax"

## Save the result

Export the HTML to:

- `screens/website_screens/cart/code.html`
