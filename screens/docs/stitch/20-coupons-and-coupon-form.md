# Brief 20: Coupons and Add or edit coupon

Screens V13 and V14 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P1.

**This brief asks for two pages, nothing more:**

1. Coupons list
2. Edit coupon (the same page is used to add one)

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub vendor" Stitch project, with `DESIGN.md` already imported.
2. Approve the Overview page from brief 4 first. These prompts reuse its frame, panels, table and badges.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Coupons list

```text
Design the Coupons page of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation, panels, table and badges from the approved Overview page in this project. "Coupons" is the current item in the navigation.

GOAL
Karim sees which coupons shoppers can use now, how often each one was used, and turns one on or off.

LOOK: RICH AND FULL
- A confident, busy shop office: solid panels, big numbers, real product photos, coupons that look like paper tickets. It must never look like a bare table on a grey background.
- Every photo is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy.
- A coupon ticket is a flat shape with a 2px #1b1a3a outline and a half-circle cut out of its left and right edges. Only coupon codes are in capitals.

PAGE, from top to bottom
1. Title "Coupons", with "Discounts for shoppers at Copper Kettle" under it. At the end, a #ffc531 pill "Add coupon".
2. Two panels in one row:
   - Left, 60% wide, solid #dfe3ff, "Last used": a large white ticket with "KILN10" very large and "10% off" under it. Beside it, two 112px photos, dinner plates and a ramen bowl, then "Lina Farouk, Dec 11", "Order CH-000120" as a #2234c9 link, and "$32.20 off" in very large type.
   - Right, 40% wide, solid #1b1a3a with white text, "Your 6 coupons": five rows, each with a large line icon, a label and a very large number at the end: Active 2, Scheduled 1, Limit reached 1, Expired 1, Off 1
3. "All coupons", one large white panel with a table:
   - Table header on a #eef0f5 strip: Code, Discount, Minimum subtotal, Dates, Used, Status. The last column has no title.
   - Column widths in the same order: 160, 110, 110, 170, 120, 150 and 270px.
   - Rows are 88px tall. The code is bold, inside a small #dfe3ff ticket. The discount is large and bold. "Used" shows the numbers, with a thin #1b1a3a bar on #e1e4ee under them when there is a limit. The last column has compact outlined pills, 36px tall, on one line. "Delete" has a #b42318 outline and #b42318 text.
   - KILN10. 10% off. $50.00. Nov 20 to Dec 31. 4 of 50. Active. "Edit", "Turn off"
   - SHELF20. $20.00 off. $150.00. From Dec 1. 1, no limit. Active. "Edit", "Turn off"
   - NEWYEAR15. 15% off. $60.00. Jan 1 to Jan 10, 2027. 0 of 100. Scheduled. "Edit", "Turn off", "Delete"
   - SECONDS5. $5.00 off. $25.00. From Nov 16. 5 of 5. Limit reached. "Edit", "Turn off"
   - OPENING15. 15% off. No minimum. Nov 9 to Nov 23. 3 of 20. Expired. "Edit", "Turn off"
   - TEATIME8. $8.00 off. $40.00. Any time. 0, no limit. Off. "Edit", "Turn on", "Delete"
4. Two panels in one row:
   - Left, half width, white, "How coupons work": three rows, each with a 56px #dfe3ff circle and a large icon:
     - "Once per customer": "Each customer can use a coupon one time."
     - "Off the items only": "The discount comes off the items, before shipping and tax."
     - "Only at Copper Kettle": "Your codes don't work in other stores."
   - Right, half width, white, "What shoppers see at checkout": a preview of a shop window. A #c8461e name band with "Copper Kettle" in large white Big Shoulders Display, then a #fbe1d6 window on a 12px #1b1a3a bar. In it, a white receipt: "KILN10, 10% off" in a ticket, Subtotal $322.00, Discount −$32.20, Shipping $15.00, Tax (14%) $40.57, Total $345.37 very large.

STATUS BADGES
White pills with a 1.5px outline, an icon and a label in sentence case, as on the Overview: Active (check), Scheduled (calendar), Limit reached (full circle), Expired (empty hourglass), Off (power sign). Active and Scheduled are #1b1a3a, the others #5a5878. No green, yellow or blue badges.

DO NOT ADD
"Delete" on coupons that were used, checkboxes, bulk actions, a search field, charts, percentages of sales, "revenue from coupons", sharing buttons, automatic discounts, a second marigold button, the store's orange outside the checkout preview, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Edit coupon

```text
Design the Edit coupon page of the CommerceHub vendor dashboard. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, side navigation, panels, tickets and badges from the approved Coupons page in this project. "Coupons" is the current item in the navigation.

GOAL
Karim changes the coupon KILN10 and sees, with a real cart, what the customer pays and what he still earns. The code and type are locked. Every field is already filled in.

LOOK: RICH AND FULL
- As full and confident as the approved Coupons page: solid panels, large photos, very big numbers. It must never look like a bare form on a grey background.
- Every photo is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners, a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Both columns end at the same height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title, panel titles and big numbers use Anybody, extra wide and heavy. Numbers line up in columns.
- Fields are white, 48px tall, with 10px corners, a 1.5px #5a5878 border and a bold label above.

PAGE, from top to bottom
1. Link "Back to coupons" in #2234c9. Title "Edit KILN10", with "Used 4 times, last on Dec 11, 2026" under it. At the end, the badge "Active".
2. Two columns of equal height:
   LEFT, 460px, two white panels:
   - "Discount":
     - A solid #dfe3ff ticket, full width and 160px tall, that can't be edited. "KILN10" very large, under it a percent icon and "Percentage" in large type, and at the end a lock icon in a 48px white circle. It has no field borders, so it doesn't look like a form field.
     - Under the ticket, small text: "The code and type can't be changed."
     - A field "Percentage": "10" in large type, with "%" at the end
   - "Rules":
     - Minimum subtotal (optional): "$50.00". Small text: "Counted before the discount."
     - Start date (optional) "Nov 20, 2026" and End date (optional) "Dec 31, 2026", side by side, with calendar icons
     - Usage limit (optional): "50". Small text: "4 used so far, 46 left."
     - A #eef0f5 strip with a large switch, turned on: "Coupon is on", "Shoppers can use it now."
   RIGHT, 668px, one solid #1b1a3a panel with white text, as tall as the left column, "What KILN10 does to a real cart":
   - "The items from order CH-000120". Two wide photos side by side, 180px tall, on #fbe1d6, with labels under them: "4 × Dinner plates, set of 4", "$288.00" and "1 × Ramen bowl, 1 L", "$34.00".
   - Two white receipts side by side, with #1b1a3a text:
     - "Without the coupon": Subtotal $322.00. Discount $0.00. Shipping Free. Tax (14%) $45.08. A 2px line. "Customer pays" $367.08, very large.
     - "With KILN10", with a small #dfe3ff ticket: Subtotal $322.00. Discount −$32.20. Shipping $15.00. Tax (14%) $40.57. A 2px line. "Customer pays" $345.37, very large.
   - A #dfe3ff strip with #1b1a3a text and a truck icon: "The discount takes the items from $322.00 to $289.80. Free shipping starts at $300.00, so the customer pays $15.00 for shipping."
   - Two large facts in one row: "Customer pays $21.71 less" and "Your share is $330.88", with "$350.98 without the coupon" under the second
3. "Good to know", full-width white panel with three facts in one row, each with a large icon in a 56px #dfe3ff circle: "Each customer can use this coupon once." "If an order ends without a payment, the customer can use the coupon again." "If a paid order is cancelled, the coupon stays used."
4. Last bar of the page, solid #1b1a3a with 16px corners: "Changes apply to new orders only" in large white type. At the end, a white outlined pill "Discard" and a large #ffc531 pill "Save changes".

DO NOT ADD
A delete button, a field or choice for the code or type, a maximum discount field, product or category rules, customer groups, free shipping coupons, a "generate code" button, charts, a step-by-step wizard, a second marigold button, the store's orange on buttons or the frame, drop shadows, gradients, all-caps labels.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area or a white panel, make photos, tickets and numbers about 30% larger, and keep 24px between panels.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit photo of handmade pottery that fills its frame.` |
| Panels end at different heights | `Make the panels in each row end at the same height by enlarging the photos and numbers and spacing the content evenly. Do not leave blank space at the bottom.` |
| Badges are green, yellow and red | `Make all badges white with an outline and a distinct icon: check, calendar, full circle, empty hourglass, power sign.` |
| The table is too wide (Coupons list) | `Reduce the space between columns so the table and the three buttons of NEWYEAR15 fit beside the navigation, without sideways scrolling.` |
| The example shows wrong amounts (Edit coupon) | `Use exactly these totals: without the coupon $367.08, with KILN10 $345.37. Shipping is Free in the first receipt and $15.00 in the second.` |
| Only one receipt appears (Edit coupon) | `Show two receipts side by side: "Without the coupon" and "With KILN10". Both have the same lines in the same order.` |
| "Delete" appears on every coupon (Coupons list) | `Show "Delete" only for NEWYEAR15 and TEATIME8, because nobody has used them. The other rows have "Edit" and "Turn off".` |
| The code or type can be edited (Edit coupon) | `Show KILN10 and "Percentage" in one solid #dfe3ff ticket with a lock icon. No field, choice cards or dropdown for them.` |
| A delete button appears (Edit coupon) | `Remove the delete button. KILN10 was already used, so it can only be turned off.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: color areas, tickets, photos and big numbers, with no large blank spaces
- [ ] The list shows five different statuses, and they work without color
- [ ] The frame, panels and badges match the approved Overview
- [ ] The totals are $367.08 without the coupon and $345.37 with it
- [ ] It is clear why shipping costs $15.00 with the coupon
- [ ] Each page has one marigold button: "Add coupon", then "Save changes"
- [ ] "Delete" appears only for NEWYEAR15 and TEATIME8, and not on the Edit page
- [ ] KILN10 and "Percentage" are locked on the Edit page, and the other settings can be changed

## Save the results

Export the HTML to:

- `screens/vendor_dashboard_screens/coupons/code.html`
- `screens/vendor_dashboard_screens/coupon-form/code.html`
