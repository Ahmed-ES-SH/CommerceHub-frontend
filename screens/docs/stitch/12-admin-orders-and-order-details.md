# Brief 12: Admin orders and Order details

Screens D5 and D6 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for two pages, nothing more:**

1. Orders list, for all stores
2. Order details

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub admin" Stitch project, with `DESIGN.md` already imported.
2. Approve the Alerts page from brief 10 first. These prompts reuse its frame, panels, store tiles and table.
3. Attach one screenshot to the first prompt: your approved vendor Orders list from brief 7. It shows the table and the three status badges.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Orders list

```text
Design the Orders page of the CommerceHub admin dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, demo strip, side navigation, panels and store tiles from the approved Alerts page in this project. "Orders" is the current item in the navigation. The table and badges look like the attached seller's Orders page.

GOAL
Sara finds any order from any store, and sees at once if a customer is still owed money.

LOOK: RICH AND FULL
- A calm, busy control room: solid panels, real product photos, colored store tiles, big numbers. It must never look like a bare table on a grey background.
- Every photo is a realistic, well-lit product photo that fills its frame. No grey boxes or placeholder icons.
- White panels with 16px corners, a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy.

STORE TILE: a square with 8px corners in the store's color, with its initials. CK, white on #c8461e. ST, #1c3b22 on #c9e4ca. NK, white on #0f766e. BB, white on #7c3aed. MM, #4a1b28 on #f4b6c2. PP, white on #2e3a59. RS, white on #c8461e.

PAGE, from top to bottom
1. Title "Orders", with "Every order from every store" under it.
2. Two panels in one row:
   - Left, half width, solid #1b1a3a with white text, "Refund failed": a 160px photo of a folded moss green wool hoodie. Beside it "CH-000119" in large type, "$87.96" as the largest number on the page, "Adam Reed is still owed this money", the NK tile with "Northwind Knits", and a #ffc531 pill "Open order".
   - Right, half width, solid #dfe3ff, "All orders": a very large "123" and "from 7 stores". Below, "Pick a store to see only its orders" and seven 64px store tiles in one row with their names under them: Copper Kettle, Salt Lane Tea, Northwind Knits, Byte Bazaar, Moss & Mortar, Paper & Pine, Rusty Spoke.
3. One large white panel with the filters and the table:
   - Four wide dropdowns in one row, each with a label above: "Store" All, "Order status" All, "Payment" All, "Delivery" All. At the end of the row: "123 orders" in large type.
   - Table header on a #eef0f5 strip: Order, Store, Customer, Total, Order status, Payment, Delivery
   - Rows are 80px tall. "Order" has a 56px product photo, the number in bold and the date under it. "Store" has a 36px tile and the name. "Customer" has the name and the number of items under it. Totals are bold.
   - CH-000123, Dec 12, mug. CK Copper Kettle. Mona Hassan, 3 items. $113.04. Confirmed. Paid. Not started
   - CH-000122, Dec 12, ramen bowl. CK Copper Kettle. Omar Khaled, 1 item. $53.76. Waiting for payment. Unpaid. Not started
   - CH-000121, Dec 11, small teapot on a cup. ST Salt Lane Tea. Rami Aziz, 1 item. $58.32. Expired. Refunded. Not started
   - CH-000120, Dec 11, dinner plates. CK Copper Kettle. Lina Farouk, 5 items. $345.37. Confirmed. Paid. Processing
   - CH-000119, Dec 10, moss hoodie. NK Northwind Knits. Adam Reed, 1 item. $87.96. Cancelled. Refund failed. Not started
   - CH-000118, Dec 10, travel charger. BB Byte Bazaar. Julia Stone, 2 items. $82.26. Cancelled. Refunded. Not started
   - CH-000117, Dec 9, dinner plates. CK Copper Kettle. Sam Carter, 1 item. $97.08. Confirmed. Paid. Shipped
   - CH-000116, Dec 9, wool beanie. NK Northwind Knits. Mona Hassan, 2 items. $87.96. Confirmed. Paid. Shipped
   - CH-000115, Dec 8, copper watering can. MM Moss & Mortar. Theo Grant, 2 items. $72.00. Confirmed. Paid. Delivered
   - CH-000114, Dec 8, brass pen. PP Paper & Pine. Eva Lind, 1 item. $53.76. Expired. Refunded. Not started
   - Panel footer: "Showing 1 to 10 of 123", "Previous" (disabled) and "Next" as outlined pills

STATUS BADGES
The same white outlined pills with icons as in the screenshot. One more: Refund failed (exclamation mark), with a #b42318 outline, icon and label. Expired, Cancelled and Refunded are #5a5878, the others #1b1a3a. No green, yellow or blue badges.

DO NOT ADD
Checkboxes, bulk actions, export, a search field, charts, percentages, customer avatars, email addresses, tracking numbers, buttons inside the table rows, a second marigold button, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Order details

```text
Design the Order details page of the CommerceHub admin dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, demo strip, side navigation, panels, store tiles and status badges from the approved Orders page in this project. "Orders" is the current item in the navigation.

GOAL
The refund for order CH-000119 failed. Sara sees what happened step by step, who still has the money, and what to do next.

LOOK: RICH AND FULL
- As full and confident as the approved Orders page: solid panels, a large photo, very big numbers. It must never look like plain text on a grey background.
- The photo is realistic, well lit and fills its frame. No grey boxes.
- White panels with 16px corners, a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The content fills the whole width beside the navigation.
- Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878. Page title, panel titles and big numbers use Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Link "Back to orders" in #2234c9. Title "Order CH-000119" with "Placed by Adam Reed on Dec 10, 2026 at 11:22 AM" under it. At the end, three labeled badges: Order: Cancelled. Payment: Refund failed (#b42318). Delivery: Not started.
2. Full-width solid #1b1a3a panel with white text, two halves:
   - Left: a white warning icon in a #b42318 circle, "$87.96" as the largest number on the page, "Adam Reed is still owed this money", and "The bank declined the refund on Dec 12, 9:40 AM."
   - Right, "What to do": three steps with large numbers. 1 "Find this payment in Stripe." 2 "Send the $87.96 again, or pay Adam another way." 3 "Come back and mark the alert as resolved." Below, a #ffc531 pill "Mark as resolved" and a white outlined pill "See all alerts".
3. Three panels in one row:
   - "Items", half width, with "1 item" at the end: a 240px square photo of a folded moss green wool hoodie. Beside it "1 ×" very large, "Merino hoodie" in large type, "Moss, M", "SKU NWK-101-2", "$64.00". Under it, with a box icon: "Back in stock since Dec 11".
   - "Customer", one quarter wide, with a large pin icon: "Adam Reed", "adam.reed@example.com", then one line each: "18 Orchard Road", "Leeds LS6 2AB", "United Kingdom"
   - "Store", one quarter wide: a 96px #0f766e tile with "NK" in white, "Northwind Knits" in large type, "Ingrid Olsen", the badge "Active" (check), and a full-width outlined pill "Open store"
4. Two panels in one row:
   - "Customer paid", half width, white, like a receipt: Subtotal $64.00. Shipping $15.00. Tax (14%) $8.96. Total $87.96, very large, under a 2px line. Below: "Paid on Dec 10, 11:26 AM".
   - "Where the money is now", half width, solid #dfe3ff: one thick #1b1a3a bar across the full width. Under it "$87.96" very large, with "CommerceHub holds it for Adam Reed". Then two rows with the amount at the end: "Northwind Knits' share, taken back on Dec 11" $0.00. "Platform fee, given back on Dec 11" $0.00. Below, a 2px line and "Returned to Adam so far" with "$0.00" in large type.
5. "What happened", full-width white panel, newest first. A vertical line joins four rows with 56px icon circles. Each row has three columns: the event in large bold text with who and when under it; "What changed"; "Why", in a #eef0f5 box. Only the first circle is #b42318 with a white icon.
   - "Refund failed", Stripe, Dec 12, 9:40 AM. Payment: from Refund in progress to Refund failed. "Message from Stripe: the refund of $87.96 didn't go through. The bank declined it."
   - "Order cancelled", Adam Reed, Dec 11, 7:16 PM. Order: from Confirmed to Cancelled. Payment: from Paid to Refund in progress. "Cancelled by the customer before processing started. No message from Stripe."
   - "Payment received", Stripe, Dec 10, 11:26 AM. Order: from Waiting for payment to Confirmed. Payment: from Unpaid to Paid. "Message from Stripe: Adam Reed paid $87.96. It matches the order total."
   - "Order placed", Adam Reed, Dec 10, 11:22 AM. Order: Waiting for payment. Payment: Unpaid. Delivery: Not started. "The customer went to the payment page. No message from Stripe."

DO NOT ADD
A "Retry refund" button, delivery buttons or steps, "Cancel and refund", partial refunds, card numbers, technical codes, tracking numbers, invoices, a chat, internal notes, maps, a second marigold button, green, yellow or blue badges, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel that fills the full width, make photos, store tiles and numbers about 30% larger, and keep 24px between panels.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit product photo that fills its frame.` |
| Panels end at different heights | `Make the panels in each row end at the same height by enlarging the photos and numbers and spacing the content evenly. Do not leave blank space at the bottom.` |
| The table is too wide (Orders) | `Reduce the space between columns so all seven fit beside the navigation, without sideways scrolling. Keep the number of items under the customer's name.` |
| The three statuses become one | `Show three separate statuses: Order status, Payment, Delivery.` |
| Badges are green, yellow and red | `Make all badges white with an outline and a distinct icon. Only "Refund failed" uses #b42318.` |
| A delivery or retry button appears (Order details) | `Remove it. The admin can't change delivery or send a refund from this page. Keep only "Mark as resolved", "See all alerts" and "Open store".` |
| The timeline loses the reasons (Order details) | `Give each of the four events three columns: the event with who and when, what changed, and why in an #eef0f5 box.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: solid panels, photos, store tiles and big numbers, with no large blank spaces
- [ ] The frame, demo strip and tiles match the approved Alerts page
- [ ] Every order shows its store, and Order, Payment and Delivery are three separate statuses
- [ ] "Refund failed" stands out, with an icon and words and not only a color
- [ ] The amounts are right: $64.00 + $15.00 + $8.96 = $87.96, and the whole $87.96 is held for Adam. The share and the fee are $0.00
- [ ] The timeline has four events, and each one says why it happened
- [ ] Each page has one marigold button: "Open order", then "Mark as resolved"
- [ ] There are no buttons that change delivery or send a refund

## Save the results

Export the HTML to:

- `screens/admin_dashboard_screens/orders/code.html`
- `screens/admin_dashboard_screens/order-details/code.html`
