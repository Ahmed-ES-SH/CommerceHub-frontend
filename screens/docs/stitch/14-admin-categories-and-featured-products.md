# Brief 14: Admin categories and Featured products

Screens D4 and D10 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Categories is priority P0, Featured products is P1.

**This brief asks for two pages, nothing more:**

1. Categories
2. Featured products

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub admin" Stitch project, with `DESIGN.md` already imported.
2. Approve the Alerts page from brief 10 first. These prompts reuse its frame, panels and store tiles.

The Categories page shows Arabic words. They are the names the admin typed, so they belong in the English design.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Categories

```text
Design the Categories page of the CommerceHub admin dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, demo strip, side navigation and panels from the approved Alerts page in this project. "Categories" is the current item in the navigation. "Alerts" keeps its number 5.

GOAL
Sara adds a category with an English and an Arabic name, and sees the whole list in both languages. Sellers choose one of these categories for each product.

LOOK: RICH AND FULL
- A well-stocked shop guide: solid panels, large photos, big names in two scripts. Never a bare tree or table on a grey background.
- Every photo is realistic, well lit and fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height: when one has fewer rows, its rows are taller. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and panel titles use Anybody, extra wide and heavy. Arabic names use Readex Pro, as large as the English names, aligned to the right and read from right to left.
- Fields are white, 52px tall, with 10px corners, a 1.5px #5a5878 border and a bold label above.

PAGE, from top to bottom
1. Title "Categories", with "Shared by every store, in two levels" under it. At the end, in large type: "6 main categories" and "16 inside them".
2. Two panels in one row:
   - Left, two thirds wide, white, "Add a category". Filled-in fields:
     - Two fields side by side: "English name": "Pots and planters". "Arabic name": "أصص وأحواض زراعة", right-aligned
     - "Goes inside", a full-width dropdown: "Garden". Small text with an info icon under it: "Only main categories are listed, because categories have two levels at most."
     - At the bottom, a #ffc531 pill "Add category" and an outlined pill "Clear"
   - Right, one third wide, solid #1b1a3a with white text, "What shoppers will see": a large photo of terracotta pots and planters that fills the width. Below it, "In English" with three white pills: "Houseplants", "Garden tools", "Pots and planters". Then "In Arabic" with three white pills in a right-to-left row: "نباتات منزلية", "أدوات الحديقة", "أصص وأحواض زراعة". In both rows the new name is the #dfe3ff pill.
3. "All categories", a grid of white panels, 2 columns and 3 rows. Each panel starts with a #dfe3ff band: an 88px square photo, the English name in very large type with the number of products under it, the Arabic name in very large type at the right end, and a small outlined pill "Edit". Below the band, one row per category inside it, with thin lines between: the English name in bold, the number of products, the Arabic name at the right, and a small outlined pill "Edit".
   - Clothing, 12 products, ملابس (photo: folded wool knitwear)
     - Knitwear, 4, ملابس صوفية
     - Hats and scarves, 4, قبعات وأوشحة
     - Socks and gloves, 4, جوارب وقفازات
   - Food and drink, 12 products, مأكولات ومشروبات (photo: loose-leaf tea and a cup)
     - Tea, 8, شاي
     - Teaware, 4, أدوات الشاي
   - Home and kitchen, 14 products, المنزل والمطبخ (photo: stoneware bowls)
     - Mugs and cups, 5, أكواب وفناجين
     - Bowls and plates, 6, أوعية وأطباق
     - Home decor, 3, ديكور المنزل
   - Stationery, 12 products, قرطاسية (photo: notebooks and pens)
     - Notebooks, 4, دفاتر
     - Pens and pencils, 4, أقلام
     - Desk, 4, لوازم المكتب
   - Electronics, 12 products, إلكترونيات (photo: headphones and cables)
     - Cables and chargers, 6, كابلات وشواحن
     - Desk tech, 4, تقنيات المكتب
     - Audio, 2, صوتيات
   - Garden, 11 products, الحديقة (photo: houseplants in clay pots)
     - Houseplants, 6, نباتات منزلية
     - Garden tools, 5, أدوات الحديقة

DO NOT ADD
A third level, delete buttons, drag handles, on and off switches, an image upload, icons chosen per category, a description field, store colors, checkboxes, search, charts, a second marigold button, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Featured products

```text
Design the Featured products page of the CommerceHub admin dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, demo strip, side navigation, panels and store tiles from the approved Alerts page in this project. "Featured products" is the current item in the navigation. "Alerts" keeps its number 5.

GOAL
Sara chooses what shoppers see first on the home page. She decides on the products sellers nominated, checks what is featured now, and can feature any other product herself.

LOOK: RICH AND FULL
- It feels like dressing the best shop window on the street: large product photos everywhere, solid panels, big type. Never a bare table on a grey background.
- Every product has its own realistic, well-lit photo that fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title, panel titles and big numbers use Anybody, extra wide and heavy.

STORE TILE: 32px here, beside the store's name. Copper Kettle CK, white on #c8461e. Northwind Knits NK, white on #0f766e. Salt Lane Tea ST, #1c3b22 on #c9e4ca. Byte Bazaar BB, white on #7c3aed. Paper & Pine PP, white on #2e3a59. Moss & Mortar MM, #4a1b28 on #f4b6c2.

PAGE, from top to bottom
1. Title "Featured products", with "What shoppers see first on the home page. Prices are before tax." under it.
2. "Nominated by sellers", two panels in one row:
   - Left, half width, solid #1b1a3a with white text, "Next to decide": a 260px photo of a small oat-glazed bud vase with one stem. Beside it "Bud vase" in very large type, "$22.00", the Copper Kettle tile and name, "A small vase for one or two stems." and "Nominated Dec 9". A #ffc531 pill "Approve" and a white outlined pill "Reject".
   - Right, half width, white, "3 more waiting": three equal rows that fill the height. Each has a 104px photo, the name in large bold text, the price, the store tile and name, the date, and two outlined pills "Approve" and "Reject":
     - Compact mechanical keyboard, $89.00, Byte Bazaar, Dec 10
     - Cable-knit cardigan, $88.00, Northwind Knits, Dec 11
     - Tea-for-one teapot, $38.00, Salt Lane Tea, Dec 12
3. "Featured now", full-width white panel, with "8 products, newest first" at the end. A grid of 4 columns and 2 rows. Each has a large square photo, the name in bold, the price, the store tile and name, "Since" with a date, and a small outlined pill "Remove":
   - Merino hoodie, $64.00, Northwind Knits, Dec 11
   - Sencha, 100 g tin, $18.00, Salt Lane Tea, Dec 10
   - Speckled stoneware mug, $26.00, Copper Kettle, Dec 8
   - Dinner plates, set of 4, $72.00, Copper Kettle, Dec 7
   - Field notebook, dot grid, from $12.00, Paper & Pine, Dec 5
   - Braided USB-C cable, 2 m, from $15.00, Byte Bazaar, Dec 3
   - Pothos in a clay pot, from $22.00, Moss & Mortar, Dec 2
   - Copper watering can, $28.00, Moss & Mortar, Nov 30
4. "Feature any product", full-width panel in solid #dfe3ff:
   - A wide white search field, 52px tall, with a search icon and the word "mug" typed in, then an outlined pill "Search". At the end: "6 products match"
   - Six white boxes, 3 columns and 2 rows. Each has a 112px photo, the name in bold, the price, the store tile and name, and an outlined pill "Feature":
     - Speckled stoneware mug, $26.00, Copper Kettle. No pill: a white badge with a star icon, "Featured"
     - Celadon tea mug, $19.00, Salt Lane Tea
     - Enamel pencil mug, $14.00, Paper & Pine
     - Heated mug warmer, $24.00, Byte Bazaar
     - Tall latte mug, $29.00, Copper Kettle
     - Seconds mug, mixed glazes, $18.00, Copper Kettle

DO NOT ADD
Ratings, sales numbers, views, drag handles, rank numbers, schedules or end dates, a reason field, checkboxes, bulk actions, "Sponsored", a second marigold button, store colors outside the tiles, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel that fills the full width, make the photos and names about 30% larger, and keep 24px between panels.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit photo of the named product that fills its frame.` |
| Panels end at different heights | `Make the panels in each row end at the same height by making the rows and photos taller and spacing the content evenly. Do not leave blank space at the bottom.` |
| The Arabic names are missing or broken (Categories) | `Show the Arabic name of every category exactly as written in the prompt, with joined letters, in Readex Pro, aligned to the right. Do not translate or leave out any of them.` |
| The whole page turns right to left (Categories) | `Keep the page in English, from left to right. Only the Arabic category names are written from right to left.` |
| A third level appears (Categories) | `Show two levels only: a main category and the categories inside it.` |
| Every "Approve" is marigold (Featured products) | `Only the "Approve" button for the Bud vase is #ffc531. All other buttons are outlined pills.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: color areas, panels and photos, with no large blank spaces
- [ ] Every image is a real-looking photo of the right product
- [ ] The frame, demo strip and store tiles match the approved Alerts page
- [ ] Each of the 6 main categories and the 16 inside them has an English and an Arabic name
- [ ] The Arabic letters are joined and read from right to left
- [ ] There is no third level, and the form says why
- [ ] Nominated, featured and search results are three clearly separate parts
- [ ] Each page has one marigold button: "Add category", then "Approve" for the Bud vase

## Save the results

Export the HTML to:

- `screens/admin_dashboard_screens/categories/code.html`
- `screens/admin_dashboard_screens/featured-products/code.html`
