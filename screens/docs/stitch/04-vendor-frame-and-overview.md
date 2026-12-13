# Brief 4: Vendor dashboard frame and Overview

Screens V1 and V3 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for one page, nothing more:**

1. Overview, inside the dashboard frame

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Create a **new** Stitch project called "CommerceHub vendor". Choose **web**, not mobile app.
2. Import `DESIGN.md`.
3. Attach one screenshot of the built sign-in page (`/en/login`). It shows the cobalt header, pill buttons and form fields.

## Prompt: Overview, inside the dashboard frame

```text
Design the vendor dashboard for CommerceHub, a marketplace of many small independent stores. This is the Overview page, the first page a seller sees. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. The attached screenshot shows the header, buttons and fields.

GOAL
Karim runs the pottery store Copper Kettle. In a few seconds he sees what needs attention, what he has earned and his latest orders.

LOOK: RICH AND FULL
- A confident, busy shop office: solid panels, real product photos, big numbers. It must never look like a bare table on a grey background.
- Every image is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes or placeholder icons.
- Content sits in white panels with 16px corners and a 1px #d3d6e3 border, 24px inside padding and 24px gaps. The page background #eef0f5 shows only in the gaps.
- The content fills the whole width beside the navigation. Panels in the same row have equal height. No empty area is taller than 64px.
- Text #1b1a3a, secondary text #5a5878, font Familjen Grotesk. Page title and big numbers use Anybody, extra wide and heavy.

FRAME, the same on every vendor page
- Top bar: 64px, #1a2aa8, white text. Logo, then "Copper Kettle". At the end: "View store", EN / عربي, "Account".
- Side navigation: 240px, full height, solid #1b1a3a. Line icons with #e4e5f2 labels: Overview, Products, Orders, Balance, Landing page, Coupons, Subscribers, Store settings. The current item has a #2a2852 fill, white text and a #ffc531 icon.

PAGE, from top to bottom
1. Title "Overview", with "Saturday, Dec 12" under it. At the end, a #ffc531 pill: "Add product".
2. "Needs your attention": one #dfe3ff panel split into three parts, each with a large icon, a big number and a link. "1 order to prepare". "4 products low in stock". "1 product sold out".
3. Four number panels in one row:
   - Solid #1b1a3a with white text: "Available" $1,284.60, "Ready to be paid out."
   - "Pending" $533.10, "On hold for 7 days. $93.48 is available on Dec 16."
   - "Revenue, last 30 days" $2,940.50, "Order totals, minus refunds."
   - "Orders by status": one thick horizontal bar in four shades of #1b1a3a, with a legend: Confirmed 28, Expired 3, Cancelled 2, Waiting for payment 1
4. "Recent orders", full-width panel, link "See all orders". Rows are 64px tall and start with a 44px product photo. Columns: Order, Date, Customer, Total, Order status, Payment, Delivery.
   - CH-000123, Dec 12, Mona Hassan, $113.04, Confirmed, Paid, Not started
   - CH-000122, Dec 12, Omar Khaled, $53.76, Waiting for payment, Unpaid, Not started
   - CH-000120, Dec 11, Lina Farouk, $345.37, Confirmed, Paid, Processing
   - CH-000117, Dec 9, Sam Carter, $97.08, Confirmed, Paid, Shipped
   - CH-000112, Dec 7, Nour Adel, $44.64, Cancelled, Refunded, Not started
5. Three panels in one row:
   - "Best sellers": three rows with 64px photos and a bar showing the amount. Speckled stoneware mug, 18 sold. Ramen bowl, 11 sold. Dinner plates, set of 4, 7 sold.
   - "Low stock": four rows with 64px photos. Pasta plates, pair, "Sold out" in #b42318 with an icon. Bud vase, Rust, 2 left. Wide serving bowl, 3 left. Pouring jug, 4 left.
   - "What shoppers see": a small preview of the shopfront. Name band in #c8461e with "Copper Kettle" in white Big Shoulders Display, a #fbe1d6 window with three pottery photos, standing on a #1b1a3a bar. Outlined pill "View store".

STATUS BADGES
Small white pills with a 1.5px outline, an icon and a label in sentence case. Order: Waiting for payment (clock), Confirmed (check), Cancelled (cross). Payment: Unpaid (empty circle), Paid (filled circle with check), Refunded (turning arrow). Delivery: Not started (empty circle), Processing (half-filled circle), Shipped (truck). Cancelled and Refunded are #5a5878, the others #1b1a3a. No green, yellow or blue badges.

DO NOT ADD
Line charts, trend arrows, percentages, a "Withdraw" button, a search bar or bell in the top bar, the store's orange anywhere except the shopfront preview, drop shadows, gradients, all-caps labels, arrows on buttons.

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
| Badges are green, yellow and red | `Make all badges white with a #1b1a3a outline and a distinct icon.` |
| The three statuses become one column | `Show three separate columns: Order status, Payment, Delivery.` |
| Line charts or percentages appear | `Remove the charts, trends and percentages. Keep only the "Orders by status" bar and the best seller bars.` |
| The table is too wide | `Reduce the space between columns so all seven fit beside the navigation, without sideways scrolling.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The page looks full: color areas, panels and photos, with no large blank spaces
- [ ] Every image is a real-looking photo
- [ ] Eight navigation items, with the current one clear
- [ ] Available and Pending are clearly different, and the 7-day hold is explained
- [ ] No "Withdraw" button, because the admin records payouts
- [ ] Three separate status columns, and badges that work without color
- [ ] The store's orange appears only in the shopfront preview

## Save the result

Export the HTML to:

- `screens/vendor_dashboard_screens/overview/code.html`
