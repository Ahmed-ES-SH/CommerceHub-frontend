# Brief 15: Store unavailable and Page not found

Screens W3 and W4 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for two pages, nothing more:**

1. Store unavailable
2. Page not found

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub website" Stitch project, with `DESIGN.md` already imported.
2. Approve the Cart page from brief 1 first. These prompts reuse its header, awning, shop windows and footer.
3. Attach two files to the second prompt: a screenshot of the top of the built home page (`/en`), which shows the search field and the street, and the picture `public/auth/404-page.png`, which shows the idea of an empty space in a row of shops.

**Already built:** the app has a small page for a wrong store address, such as `/en/s/kettel`. It says "No store at this address" in a dashed box. Every other wrong address still shows the plain default page, and there is no page for general errors. Page 2 is the new design for all of them. The general error page has the same layout with other words, so it is in the build notes.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Store unavailable

```text
Design the Store unavailable page of CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the header, awning, shop windows and footer from the approved Cart page in this project. The cart count is 6.

GOAL
A shopper opened the page of Rusty Spoke, but the store can't be visited right now. They understand this at once, learn what it means for their orders, and move on to another store. The page is calm. It blames nobody and gives no reason.

LOOK: RICH AND FULL
- The page feels like a lively shopping street where one shop is shut: bold color bands, real product photos and large type. It must never look like an error message on a grey background.
- Every image is a realistic, well-lit product photo that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in solid color areas or white panels with 16px corners, standing on a 12px #1b1a3a bar. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px. No empty area is taller than 96px. Panels in the same row have equal height.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Awning, full page width, blue stripes #2234c9 and #2b3fd8 with a scalloped edge. In white: a very large heading "Rusty Spoke is unavailable right now", and "You can't visit or buy from this store at the moment. The other stores on the street are open." Below, a #ffc531 pill "See every store".
2. The closed shop, full content width, directly under the awning:
   - An 88px name band in #c8461e with "Rusty Spoke" in large white Courier Prime
   - Below it, a roll-up metal shutter, 320px tall, pulled all the way down. Horizontal slats in a darker shade of #c8461e, with #c8461e side frames and a handle at the bottom. Nothing behind it is visible.
   - In the middle of the shutter hangs a #1b1a3a sign with 6px corners and the words "Store unavailable" in large white type
   - It stands on a 12px #1b1a3a bar
3. Heading "Open on the street", with "Six stores you can visit now." Six shop windows in two rows of three, equal size. Each has a 56px name band in the store's color with the store's name in its own typeface, and a window in its tint with side frames in its color, standing on a 12px #1b1a3a bar. In the window: two large 160px photos side by side, one line of text, the number of products, and an outlined pill.
   - Northwind Knits, #0f766e, white text, tint #d5ece8, Zilla Slab. Photos: a wool hoodie, a knitted beanie. "Merino knitwear, made in small runs." 12 products. "Visit Northwind Knits"
   - Salt Lane Tea, #c9e4ca, text #1c3b22, tint #e8f3e8, Young Serif. Photos: a tea tin, a cast-iron teapot. "Loose-leaf green and black teas." 12 products. "Visit Salt Lane Tea"
   - Copper Kettle, #c8461e, white text, tint #fbe1d6, Big Shoulders Display. Photos: a speckled mug, a ramen bowl. "Wheel-thrown mugs, bowls and plates." 14 products. "Visit Copper Kettle"
   - Paper & Pine, #2e3a59, white text, tint #e0e4ef, Courier Prime. Photos: a notebook, a brass pen. "Notebooks, pens and desk goods." 12 products. "Visit Paper & Pine"
   - Byte Bazaar, #7c3aed, white text, tint #ece3fd, Silkscreen. Photos: a braided cable, a compact keyboard. "Cables, chargers and desk tech." 12 products. "Visit Byte Bazaar"
   - Moss & Mortar, #f4b6c2, text #4a1b28, tint #fbe4e9, Fredoka. Photos: a pothos in a clay pot, a cactus. "Houseplants in handmade clay pots." 11 products. "Visit Moss & Mortar"
4. One solid #1b1a3a panel with white text, "If you already shopped here". Three columns, each with a 48px line icon, a bold title and one or two sentences:
   - "You paid for an order". "You can still follow its delivery. If the store hasn't started on it, you can cancel it for a full refund."
   - "You didn't finish paying". "That order has ended, and you weren't charged."
   - "Its items are in your cart". "They stay there, but you can't check them out while the store is unavailable."
   At the end of the panel, a white outlined pill "See my orders".
5. Footer, as on the Cart page.

DO NOT ADD
The words suspended, banned, closed for good or sorry. A reason, a date when the store reopens, a "Notify me" field, a way to contact the store, warning triangles, red color, Rusty Spoke's products, a second marigold button, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Page not found

```text
Design the Page not found page of CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the header, awning and footer from the approved Cart page in this project. The cart count is 6. The attached screenshot shows the search field and the street of shopfronts. The attached picture shows the idea: an empty space in a row of shops. Use the idea, but leave out its number and its characters.

GOAL
The shopper followed a wrong or old link. They see it at once, and can search, go home or visit a store without starting over.

LOOK: RICH AND FULL
- The page feels like a lively shopping street with one empty space in the row: bold color bands, real product photos and large type. It must never look like an error message on a grey background.
- Every image is a realistic, well-lit product photo that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in solid color areas or white panels with 16px corners, standing on a 12px #1b1a3a bar. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px. No empty area is taller than 96px. Columns side by side end at the same height.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Awning, full page width, blue stripes #2234c9 and #2b3fd8 with a scalloped edge. Two columns:
   - Left, in white: a very large heading "Page not found", and "Nothing stands at this address. The link may be mistyped, or the page may have moved."
   - Right, 470px: the white search pill from the home page, with the text "Mugs, tea, wool, plants…" and a #ffc531 button "Search all stores". Below it, a white outlined pill "Go to home page".
2. The street, full content width, directly under the awning. One row, 400px tall, standing on a single long 12px #1b1a3a bar: three shopfronts, an empty space, three shopfronts, with 12px gaps.
   - Each shopfront is 150px wide: a 56px band in the store's color, then a window in its tint with the store's name running from top to bottom in its own typeface, and one product photo at the bottom that fills the width of the window.
   - Left of the space: Northwind Knits, #0f766e, tint #d5ece8, name #0e6f67 in Zilla Slab, photo of a wool hoodie. Salt Lane Tea, #c9e4ca, tint #e8f3e8, name #2f6b3a in Young Serif, photo of a tea tin. Copper Kettle, #c8461e, tint #fbe1d6, name #b23b0b in Big Shoulders Display, photo of a speckled mug.
   - The empty space, 268px wide: solid #dfe3ff with a 2px dashed #2234c9 outline in the shape of a shopfront, a large #2234c9 map pin icon, and "No page here" in large type.
   - Right of the space: Paper & Pine, #2e3a59, tint #e0e4ef, name #2e3a59 in Courier Prime, photo of a notebook. Byte Bazaar, #7c3aed, tint #ece3fd, name #6d28d9 in Silkscreen, photo of a keyboard. Moss & Mortar, #f4b6c2, tint #fbe4e9, name #a8324e in Fredoka, photo of a pothos in a clay pot.
   - Under the bar: "These stores are open. Pick a front to visit one."
3. Heading "Featured this week", with the link "See every store" at the end. Four product cards in a row. Each has a large square photo on the store's tint with a 10px band in the store's color on top, a small tag with the store's name, the product name, the price with "excl. tax" and an outlined pill "Add":
   - Merino hoodie, $64.00, old price $78.00 crossed out, Northwind Knits
   - Sencha, 100 g tin, $18.00, Salt Lane Tea
   - Speckled stoneware mug, $26.00, Copper Kettle
   - Dinner plates, set of 4, $72.00, Copper Kettle
4. One solid #1b1a3a panel with white text, "Looking for something of yours?" Two equal halves, each with a 64px line icon, a bold title, one sentence and a white outlined pill:
   - "An order". "Sign in to see every order you placed, from any store." Pill "See my orders"
   - "Your cart". "Your bags are where you left them." Pill "Go to cart"
5. Footer, as on the Cart page.

DO NOT ADD
Error numbers or codes, the word "Oops", jokes, cartoon characters, sad faces, a report form, a second marigold button, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a shop window, make photos and large type about 30% larger, and reduce the space between sections to 56px.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit product photo that fills its frame.` |
| Columns end at different heights | `Make the shop windows in each row the same height by enlarging the photos and spacing the content evenly. Do not leave blank space at the bottom.` |
| The shutter looks like a plain box | `Draw the shutter as a roll-up metal shutter: narrow horizontal slats with thin darker lines between them, a heavier bar and a handle at the bottom, all in a darker shade of #c8461e.` |
| The page gives a reason or an apology | `Remove the reason and the apology. The page only says that Rusty Spoke is unavailable right now.` |
| A big error number appears | `Remove the number. The heading "Page not found" says it in words.` |
| The empty space in the street disappears | `Keep the empty space between Copper Kettle and Paper & Pine: solid #dfe3ff, a dashed #2234c9 outline, a map pin and "No page here".` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: color areas, shop windows and photos, with no large blank spaces
- [ ] Every image is a real-looking photo
- [ ] Rusty Spoke's shutter is fully down, and no reason is given anywhere
- [ ] All six open stores appear on both pages, each in its own color and typeface
- [ ] Page not found says so in words, without a number
- [ ] Each page has one marigold button: "See every store", then "Search all stores"
- [ ] Page not found has a clear way back to the home page

## Save the results

Export the HTML to:

- `screens/website_screens/store-unavailable/code.html`
- `screens/website_screens/not-found/code.html`
