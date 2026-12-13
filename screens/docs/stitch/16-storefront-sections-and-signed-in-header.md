# Brief 16: Storefront sections and Signed-in header

Screens W2 and W5 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for two pages, nothing more:**

1. Storefront with four new sections
2. Home page with the account menu open

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub website" Stitch project, with `DESIGN.md` already imported.
2. Approve the Cart page from brief 1 first. These prompts reuse its header and footer.
3. Attach one screenshot to the first prompt: start the app, open `/en/s/copper-kettle`, and capture the store's front and the wide photo with its heading.
4. Attach one screenshot to the second prompt: open `/en` and capture the top of the home page, down to "Featured this week".

**What is new on each page:** on the storefront, only the four sections after the wide photo. On the home page, only the header and its menu. The rest is already built and is there so you can see the new parts in place.

**"Text and image" replaces the built text section.** The built one is only words: a heading beside a few paragraphs, with a colored bar. The new one is designed here with a large photo. Without a photo, it keeps the look of the built one.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Storefront with four new sections

```text
Design the storefront page of Copper Kettle, a pottery store on CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the header and footer from the approved Cart page in this project. The cart count is 6. The attached screenshot shows the built top of this page. Copy that part as it is and design the four sections below it.

GOAL
A shopper gets to know the store: what it makes, what is special now, how it works, and answers to common questions. The seller fills in these sections, so each one must also work with other words, photos and colors.

LOOK: RICH AND FULL
- It feels like walking into a potter's shop: warm color areas, big photos and large painted lettering. It must never look like text blocks on a grey background.
- Every image is a realistic, well-lit photo of handmade stoneware in speckled oat and iron red glazes. It fills its frame. No grey boxes or placeholder icons.
- Store colors: #c8461e with white text, light tint #fbe1d6, and #b23b0b for colored text on light areas. All section headings are in Big Shoulders Display, very large, #b23b0b. Other text is Familjen Grotesk, #1b1a3a, secondary #5a5878.
- Big panels have 16px corners and stand on a 12px #1b1a3a bar. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px. No empty area is taller than 96px. Columns side by side end at the same height. Content is 1240px wide, centered.

PAGE, from top to bottom
1. The built top, as in the screenshot:
   - The store's front: an 84px #c8461e band with "Copper Kettle" in large white letters and "14 products" at the end, above a #fbe1d6 window with "Wheel-thrown mugs, bowls and plates."
   - A wide photo of stoneware on a shelf with a 10px #c8461e band on top. Under it, the heading "Made on the wheel, fired twice" and the text "Mugs, bowls and plates thrown by hand in a two-person studio. No two pieces come out of the kiln quite alike."
2. CATEGORIES GRID. Heading "What we make". Three equal tiles in a row, each a link:
   - A 460px tall photo on #fbe1d6 with a 10px #c8461e band on top. At the bottom of the photo, a solid #c8461e label across the full width with the category in large white type and the number of products at its end.
   - "Mugs and cups", 5 products, photo of three mugs. "Bowls and plates", 6 products, photo of stacked bowls and plates. "Home decor", 3 products, photo of a bud vase and a jug.
3. BANNER. One wide panel, 300px tall, in two parts:
   - Left, three quarters wide, solid #c8461e: one message in white Big Shoulders Display, 56px, on two or three lines: "Small glaze flaw, lower price. Our seconds mugs are on the shelf." Below it, a white outlined pill "See the seconds".
   - Right, one quarter wide, #fbe1d6: a large #c8461e paper bag with "Copper Kettle" in white on it, standing on the #1b1a3a bar.
4. TEXT AND IMAGE. Two halves of equal height, about 480px, with no gap between them:
   - Left half: a photo that fills it edge to edge. Two hands shape a wet clay bowl on a potter's wheel.
   - Right half: solid #fbe1d6 with 48px padding. Heading "From clay to cup in three weeks". Two paragraphs: "We throw in small batches, so a mug you buy today was clay three weeks ago." and "Each piece dries slowly and is fired once. Then we glaze it and fire it again, in the one gas kiln we light every Thursday."
5. FAQ. Two columns of equal height:
   - Left, one third wide, solid #c8461e: the heading "Questions we hear a lot" in very large white Big Shoulders Display. At the bottom, large white line drawings of a mug and a bowl.
   - Right, two thirds wide, a white panel with five questions, separated by thin #d3d6e3 lines. Each is a 72px row in bold with a round 40px plus button at the end. The first is open, shows a minus, and has its answer below it.
     - "Can I put these in the dishwasher?" Open: "Yes. Everything is dishwasher safe and made to be used every day."
     - "What are seconds?"
     - "Why does my mug look a little different from the photo?"
     - "When do new pieces arrive?"
     - "How much is shipping?"
6. Footer, as on the Cart page.

DO NOT ADD
Reviews, ratings, customer quotes, a countdown, percentages off, social links, a contact form, opening hours, any blue inside the store's sections, any #ffc531 button, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Home page with the account menu open

```text
Design the home page of CommerceHub, a marketplace of many small independent stores, as a signed-in person sees it with the account menu open. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the footer from the approved Cart page in this project. The attached screenshot shows the built home page. Keep it as it is. The new parts are the header and the open menu.

GOAL
Karim has one account. He shops at other stores and also runs his own, Copper Kettle. From the menu he reaches his orders, his settings and his seller dashboard, or signs out.

LOOK: RICH AND FULL
- The page feels like a lively shopping street: bold color bands, real product photos and large type. The menu is crisp and solid on top of it, and is the first thing the eye finds.
- Every image is a realistic, well-lit product photo that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in solid color areas or shop windows, standing on a 12px #1b1a3a bar. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px. No empty area is taller than 96px. Columns side by side end at the same height.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

PAGE, from top to bottom
1. HEADER, 64px, #1a2aa8, white text. Logo, then the links Featured and Stores. At the end: EN / عربي, then "Account" with a person icon and a small chevron, then Cart with a #ffc531 badge showing 3. "Account" is open, so it is a white pill with #1a2aa8 text and the chevron points up.
2. THE ACCOUNT MENU, open under "Account", 8px below the header. It lies on top of the awning and the street and lines up with the end edge of the "Account" pill. 360px wide, white, 16px corners, a 2px #1b1a3a outline, no shadow. From top to bottom:
   - A solid #dfe3ff block with 20px padding: "Karim Mansour" in large bold type, "karim.mansour@example.com" under it in #5a5878
   - Two rows, 56px tall, each with a 24px line icon and a bold label: "My orders" (a paper bag icon), "Account settings" (a person with a gear)
   - A thin #d3d6e3 line
   - One taller row, 80px, with a #dfe3ff fill because the mouse is over it: a 48px #c8461e tile with "CK" in white Big Shoulders Display, then "Seller dashboard" in bold with "Copper Kettle" under it
   - A thin #d3d6e3 line
   - One row: "Sign out", with a door icon
3. AWNING, full page width, blue stripes #2234c9 and #2b3fd8 with a scalloped edge. Left: the very large white heading "Search the whole street". Right, partly covered by the menu: one line of text and the white search pill with a #ffc531 button "Search all stores".
4. THE STREET: six shopfronts in one row, 440px tall, on one long #1b1a3a bar. The first is open and wide, the others are narrow with their names running from top to bottom.
   - Open: Northwind Knits, #0f766e band with the name in white Zilla Slab and "12 products", window #d5ece8, "Merino knitwear, made in small runs." and three large photos with white price tags: Merino hoodie $64.00, Lambswool scarf $36.00, Ribbed wool beanie $28.00, each "excl. tax"
   - Narrow: Salt Lane Tea #c9e4ca, Copper Kettle #c8461e, Paper & Pine #2e3a59, Byte Bazaar #7c3aed, Moss & Mortar #f4b6c2, each with a light tint of its color as the window and its own typeface
5. "FEATURED THIS WEEK": four product cards in a row, with large square photos, a 10px band in the store's color on top, the store's name on a small tag, the price with "excl. tax" and an outlined pill "Add":
   - Sencha, 100 g tin, $18.00, Salt Lane Tea
   - Field notebook, dot grid, $12.00, Paper & Pine
   - Braided USB-C cable, 2 m, $15.00, Byte Bazaar
   - Pothos in a clay pot, $22.00, Moss & Mortar
6. Footer, as on the Cart page.

DO NOT ADD
A profile photo, notifications, a bell, messages, a wishlist, points or rewards, a list of stores to switch between, "Admin dashboard", "Open a store", a language choice inside the menu, a dark layer over the page, a second marigold button, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area, make photos and large type about 30% larger, and reduce the space between sections to 56px.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit product photo that fills its frame.` |
| Columns end at different heights | `Make the columns in each row end at the same height by enlarging the photos and spacing the content evenly. Do not leave blank space at the bottom.` |
| Blue or marigold appears in the store's sections | `Inside the store's sections use only #c8461e, #fbe1d6, #b23b0b, white and #1b1a3a. Remove blue and #ffc531 there.` |
| All questions are open | `Show only the first question open. The other four are closed rows with a plus button.` |
| The text and image section looks like a small card | `Make the photo fill the whole left half and the #fbe1d6 area fill the whole right half, both 480px tall, with no gap between them.` |
| The menu is see-through or has a shadow | `Make the menu solid white with a 2px #1b1a3a outline and no shadow.` |
| The menu covers the header or moves the page | `Place the menu 8px below the header, on top of the awning. The page behind it doesn't move.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: color areas, shop windows and photos, with no large blank spaces
- [ ] Every image is a real-looking photo
- [ ] The storefront has all four new sections: categories, banner, text and image, questions
- [ ] The new sections use only Copper Kettle's colors and typeface, and no marigold button
- [ ] The category counts are 5, 6 and 3, and add up to 14 products
- [ ] The menu has My orders, Account settings, Seller dashboard and Sign out, and nothing else
- [ ] The language switch and the cart stay visible in the header
- [ ] The home page has one marigold button: "Search all stores"

## Save the results

Export the HTML to:

- `screens/website_screens/storefront-sections/code.html`
- `screens/website_screens/signed-in-header/code.html`
