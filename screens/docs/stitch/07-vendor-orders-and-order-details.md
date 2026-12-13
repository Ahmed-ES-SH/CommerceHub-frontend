# Brief 7: Vendor orders and Order details

Screens V7 and V8 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for two pages, nothing more:**

1. Orders list
2. Order details

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub vendor" Stitch project, with `DESIGN.md` already imported.
2. Approve the Overview page from brief 4 first. These prompts reuse its frame, table and status badges.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Orders list

```text
Design the Orders page of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation, panels, table and status badges from the approved Overview page in this project. "Orders" is the current item in the navigation.

GOAL
Karim sees which order to pack next, and finds any order by its status.

LOOK: RICH AND FULL
- A confident, busy shop office: solid panels, real product photos, big numbers. It must never look like a bare table on a grey background.
- Every image is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Title "Orders", with "Everything shoppers bought from Copper Kettle" under it.
2. Two panels in one row:
   - Left, half width, solid #dfe3ff, "Next to prepare": two 120px photos side by side, a speckled mug and a ramen bowl. Beside them "CH-000123" very large, "Mona Hassan, Alexandria", "3 items, $113.04, paid today", and a #ffc531 pill "Open order".
   - Right, half width, solid #1b1a3a with white text, "Confirmed orders": four columns, each with a large line icon, a very large number and a label: 1 "Not started", 1 "Processing", 2 "Shipped", 24 "Delivered".
3. One large white panel with the filters and the table:
   - Three wide dropdowns in one row, each with a label above: "Order status" All, "Payment" All, "Delivery" All. At the end of the row: "34 orders" in large type.
   - Table header on a #eef0f5 strip: Order, Customer, Items, Total, Order status, Payment, Delivery.
   - Rows are 80px tall. "Order" has a 56px product photo, the number in bold and the date under it. Totals are bold.
   - CH-000123, Dec 12. Mona Hassan. 3 items. $113.04. Confirmed. Paid. Not started
   - CH-000122, Dec 12. Omar Khaled. 1 item. $53.76. Waiting for payment. Unpaid. Not started
   - CH-000120, Dec 11. Lina Farouk. 5 items. $345.37. Confirmed. Paid. Processing
   - CH-000117, Dec 9. Sam Carter. 1 item. $97.08. Confirmed. Paid. Shipped
   - CH-000112, Dec 7. Nour Adel. 1 item. $44.64. Cancelled. Refunded. Not started
   - CH-000109, Dec 6. Youssef Adly. 1 item. $42.36. Expired. Unpaid. Not started
   - CH-000105, Dec 4. Grace Miller. 2 items. $122.16. Confirmed. Paid. Delivered
   - CH-000101, Dec 3. Huda Samir. 2 items. $92.52. Confirmed. Paid. Shipped
   - CH-000098, Dec 2. Peter Novak. 1 item. $69.72. Confirmed. Paid. Delivered
   - CH-000094, Dec 1. Salma Reda. 4 items. $133.56. Confirmed. Paid. Delivered
   - Panel footer: "Showing 1 to 10 of 34", "Previous" (disabled) and "Next" as outlined pills

STATUS BADGES
The same white outlined pills with icons as on the Overview. Two new ones: Expired (empty hourglass, #5a5878) and Delivered (box with a check, #1b1a3a). No green, yellow or blue badges.

DO NOT ADD
Checkboxes, bulk actions, export, a search field, charts, percentages, customer avatars, delivery dates, tracking numbers, buttons inside the table rows, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Order details

```text
Design the Order details page of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation, panels and status badges from the approved Orders page in this project. "Orders" is the current item in the navigation.

GOAL
Karim packs order CH-000123, moves its delivery one step forward and sees what he earns from it.

LOOK: RICH AND FULL
- As full and confident as the approved Orders page: solid panels, large photos, big numbers. It must never look like plain text on a grey background.
- Every image is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes.
- White panels with 16px corners, a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The content fills the whole width beside the navigation.
- Panels in the same row have equal height. No empty area is taller than 64px.

PAGE, from top to bottom
1. Link "Back to orders" in #2234c9. Title "Order CH-000123" with "Placed by Mona Hassan on Dec 12, 2026 at 3:12 PM" under it. At the end, three labeled badges: Order: Confirmed. Payment: Paid. Delivery: Not started.
2. "Delivery", full-width panel in solid #dfe3ff:
   - A wide track with four large steps joined by a thick line, each with a big icon in a 64px circle: Not started (current, #1b1a3a fill, white icon), Processing, Shipped, Delivered (white circles with a #1b1a3a outline)
   - At the end, a large #ffc531 pill "Start processing". Under the track: "Delivery only moves forward. Once you start processing, the order can't be cancelled."
3. Two panels in one row:
   - Left, two thirds wide, "Items to pack", with "3 items" at the end. Two rows with 120px photos. Each shows the quantity very large, the name in large type, the option, the SKU, the unit price and the line total.
     - 2 ×, Speckled stoneware mug, 350 ml, SKU CPK-301-1, $26.00 each, $52.00
     - 1 ×, Ramen bowl, 1 L, SKU CPK-302-1, $34.00 each, $34.00
   - Right, one third wide, "Ship to", with a large pin icon. In large type, one line each: "Mona Hassan", "12 Harbour Street", "Apt 4", "Alexandria 21500", "Egypt". At the bottom, a full-width outlined pill: "Copy address".
4. Three panels in one row:
   - "Customer paid", white, like a receipt: Subtotal $86.00. Shipping $15.00. Tax (14%) $12.04. Total $113.04, very large, under a 2px line.
   - "You earn", solid #1b1a3a with white text: Order total $113.04. Platform fee −$4.30, with "5% of $86.00" under it. "Your share" $108.74, the largest number on the page. Below: "On hold for 7 days. Available on Dec 19."
   - "What happened", white, a vertical timeline with icons, newest first: "Order confirmed", by CommerceHub, 3:15 PM. "Payment received", by Stripe, 3:15 PM. "Order placed", by Mona Hassan, 3:12 PM.
5. Last panel, full width, white, one row: "Can't send this order?" with "Cancel it and the customer gets the full $113.04 back. The items return to your stock." At the end, a pill with a #b42318 outline and #b42318 text: "Cancel and refund".

DO NOT ADD
Tracking numbers, delivery companies, delivery dates, partial refunds, invoice or label printing, messages to the customer, the customer's email, maps, internal notes, a second marigold button, the store's orange, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel, make photos and numbers about 30% larger, and keep 24px between panels.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit product photo that fills its frame.` |
| Columns end at different heights | `Make the panels in each row end at the same height by enlarging the photos and numbers and spacing the content evenly. Do not leave blank space at the bottom.` |
| Badges are green, yellow and red | `Make all badges white with a #1b1a3a outline and a distinct icon, as on the Overview page.` |
| The three statuses become one | `Show three separate statuses: Order status, Payment, Delivery.` |
| The table is too wide | `Reduce the space between columns so all seven fit beside the navigation, without sideways scrolling.` |
| Any delivery step can be picked | `Only the next step can be taken. Keep one button, "Start processing", and make the four steps a plain track without buttons.` |
| Tracking numbers or delivery dates appear | `Remove tracking numbers, delivery companies and delivery dates.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: color areas, panels and photos, with no large blank spaces
- [ ] Every image is a real-looking photo
- [ ] The frame, panels and badges match the approved Overview
- [ ] Order, Payment and Delivery are three separate statuses, and work without color
- [ ] The total is $113.04 and the seller's share is $108.74
- [ ] Each page has one marigold button: "Open order", then "Start processing"
- [ ] "Cancel and refund" is easy to find but quieter than "Start processing"

## Save the results

Export the HTML to:

- `screens/vendor_dashboard_screens/orders/code.html`
- `screens/vendor_dashboard_screens/order-details/code.html`
