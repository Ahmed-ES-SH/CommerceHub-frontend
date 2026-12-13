# Brief 22: Admin overview

Screen D11 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P1.

**This brief asks for one page, nothing more:**

1. Overview

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub admin" Stitch project, with `DESIGN.md` already imported.
2. Approve the Alerts page from brief 10 and the Stores page from brief 11 first. This prompt reuses the frame, panels and store tiles of the first, and the shopfronts of the second.

## Prompt: Overview

```text
Design the Overview page of the CommerceHub admin dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, demo strip, side navigation, panels and store tiles from the approved Alerts page in this project, and the shopfronts from the approved Stores page. "Overview" is the current item in the navigation. "Alerts" keeps its number 5.

GOAL
Sara opens this page first. She sees what waits for her, then what the stores sold, what CommerceHub earned and who sells the most.

LOOK: RICH AND FULL
- A calm, busy control room above the street: solid panels, very big numbers, painted shopfronts and large product photos. Never small number cards on grey.
- Every photo is realistic, well lit and fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy.
- Store colors appear only in shopfronts and store tiles.

PAGE, from top to bottom
1. Title "Overview", with "What needs you today, and how the street is selling" under it.
2. Two panels in one row:
   - Left, two thirds wide, solid #1b1a3a with white text, "Stores waiting for review": a very large "3" and "Oldest first". Below, the three shopfronts from the Stores page side by side, each 180px tall, with the shutter rolled one third down. Under each, two lines:
     - Little Lantern, white Fredoka on #2e3a59, window #e0e4ef. "Beeswax candles", "Sent Dec 10"
     - Loom & Ladder, white Young Serif on #0f766e, window #d5ece8. "Woven baskets and rugs", "Sent again Dec 11"
     - Petal and Pumice, #4a1b28 Young Serif on #f4b6c2, window #fbe4e9. "Handmade soap", "Sent Dec 12"
     At the bottom, a large #ffc531 pill "Review stores".
   - Right, one third wide, solid #dfe3ff, "Open alerts": a very large "5". Below it, a white box with a white warning icon in a #b42318 circle, "Most urgent" and "Adam Reed is still owed $87.96 for order CH-000119." with the Northwind Knits tile (NK, white on #0f766e) and name. At the bottom, a full-width outlined pill "Open alerts".
3. Two white panels in one row, each with a large line icon:
   - Left, two thirds wide, "Sales volume": "$7,463.35" as the largest number on the page. Under it: "What customers paid, with shipping and tax, minus refunds." and "Since the first stores opened in November 2026".
   - Right, one third wide, "Commission earned (gross)": "$280.70" very large. Under it: "Our 5%, without refunded orders. Stripe's fees are not taken off yet."
4. "Where the sales went", full-width white panel. One bar, 48px thick, that fills the width, in three parts sized by amount. Under it, three columns, each with a color square, a label, a very large number and a small line:
   - #ffffff with a #1b1a3a outline: "Commission" $280.70, "Before Stripe's fees"
   - #a9abc6: "Paid out to stores" $2,517.50, "7 payouts"
   - #1b1a3a: "Still in store balances" $4,665.15, "Available and pending together"
   At the end of the title row, an outlined pill "Open payouts".
5. "Top stores", full-width white panel, with "By sales volume" under the title and an outlined pill "See all stores" at the end.
   - First row, three equal #eef0f5 boxes. Each has a 200px tall photo that fills the width, a very large place number, the store tile and name in large bold text, the sales in very large type, a thick #1b1a3a bar sized by sales, and the commission:
     - 1, Copper Kettle, CK, white on #c8461e. Photo: speckled stoneware mugs. $2,940.50. "Commission $110.55"
     - 2, Northwind Knits, NK, white on #0f766e. Photo: folded wool knitwear. $2,070.40. "Commission $77.95"
     - 3, Moss & Mortar, MM, #4a1b28 on #f4b6c2. Photo: houseplants in clay pots. $849.10. "Commission $31.90"
   - Second row, two equal #eef0f5 boxes with a 140px square photo and the same content beside it:
     - 4, Salt Lane Tea, ST, #1c3b22 on #c9e4ca. Photo: loose-leaf tea. $696.00. "Commission $26.15"
     - 5, Byte Bazaar, BB, white on #7c3aed. Photo: headphones and cables. $509.70. "Commission $19.20"

DO NOT ADD
Line or pie charts, trend arrows, growth percentages, a date picker, visitor numbers, ratings, "Net profit", a list of orders, "Approve" buttons, a second marigold button, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel that fills the full width, make the numbers, shopfronts and photos about 30% larger, and keep 24px between panels.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit photo of what the store sells that fills its frame.` |
| Panels end at different heights | `Make the panels in each row end at the same height by enlarging the numbers, shopfronts and photos and spacing the content evenly. Do not leave blank space at the bottom.` |
| The shopfronts look like plain cards | `Draw each waiting store as a small shopfront: a name band in its color, a pale window with its goods and a slatted shutter rolled one third down, as on the Stores page.` |
| Trend charts or growth numbers appear | `Remove all trend charts, arrows and growth percentages. Keep only the thick bar in "Where the sales went" and one plain bar for each top store.` |
| "Gross" is missing from the commission | `Title the panel "Commission earned (gross)" and keep the line "Our 5%, without refunded orders. Stripe's fees are not taken off yet."` |
| The numbers changed | `Use exactly these amounts: sales volume $7,463.35, commission $280.70, paid out to stores $2,517.50, still in store balances $4,665.15.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The page looks full: solid panels, shopfronts, big numbers and photos, with no large blank spaces
- [ ] The frame, demo strip and store tiles match the approved Alerts page
- [ ] The 3 waiting stores and the 5 open alerts come first
- [ ] The commission says "gross" and explains it in one line
- [ ] The three parts of the bar add up to $7,463.35
- [ ] The five top stores are in order, from $2,940.50 to $509.70
- [ ] There are no trend charts and no growth numbers
- [ ] "Review stores" is the only marigold button

## Save the result

Export the HTML to:

- `screens/admin_dashboard_screens/overview/code.html`
