# Brief 18: My orders and Order details

Screens C4 and C5 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P1.

**This brief asks for two pages, nothing more:**

1. My orders
2. Order details

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the "CommerceHub website" Stitch project, with `DESIGN.md` already imported.
2. Approve the Cart page from brief 1 and the Payment result page from brief 3 first. These prompts reuse their header, awning, shop windows, bags, receipt and footer.

These pages are for the **shopper**. They never show the platform fee or the seller's share. The seller's view of the same order is in brief 7.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: My orders

```text
Design the My orders page of CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the header, awning, shop windows, paper bags and footer from the approved Cart page in this project. In the header, "Sign in" becomes "Account" with a person icon. The cart count is 3.

GOAL
Mona sees every order she placed, from any store, newest first. She knows at a glance which store it was and where the order stands, and opens the one she needs.

LOOK: RICH AND FULL
- The page feels like a street of the shops Mona bought from: bold color bands, real product photos and large type. It must never look like a table or a list on a grey background.
- Every image is a realistic, well-lit product photo that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in shop windows in each store's color and tint, standing on 12px #1b1a3a bars. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px. No empty area is taller than 96px. All six shop windows are the same size.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Awning, full page width, blue stripes #2234c9 and #2b3fd8 with a scalloped edge. In white: a very large heading "My orders", and "6 orders from 6 stores, newest first." At the end, two pills side by side: "My orders" (white fill, #1a2aa8 text, current) and "Account settings" (white outline).
2. Six shop windows in three rows of two, 608px wide each, with 24px between them. Each has:
   - A 60px name band in the store's color with the store's name in large type in its own typeface, and the number of items at the end
   - A window in the store's tint with 12px side frames in its color. Inside, two columns of equal height:
     - Left, 200px wide: the product photo, filling the full height. With two products, two photos, one above the other.
     - Right, a white panel: the order number in very large bold type, the date, one line with the products, the total in large type, then three small lines, "Order", "Payment", "Delivery", each with its badge at the end. At the bottom, a full-width outlined pill "See order".
   The six orders, in this order:
   - Copper Kettle, #c8461e, white text, tint #fbe1d6, Big Shoulders Display. 3 items. CH-000123. Dec 12, 2026. Speckled stoneware mug, Ramen bowl. $113.04. Confirmed, Paid, Not started. Photos: speckled mug, ramen bowl
   - Northwind Knits, #0f766e, white text, tint #d5ece8, Zilla Slab. 2 items. CH-000116. Dec 9, 2026. Ribbed wool beanie, Lambswool scarf. $87.96. Confirmed, Paid, Shipped. Photos: beanie, scarf
   - Salt Lane Tea, #c9e4ca, text #1c3b22, tint #e8f3e8, Young Serif. 2 items. CH-000103. Dec 4, 2026. Sencha, 100 g tin. $56.04. Confirmed, Paid, Delivered. Photo: green tea tin
   - Paper & Pine, #2e3a59, white text, tint #e0e4ef, Courier Prime. 1 item. CH-000091. Nov 30, 2026. Enamel pencil mug. $30.96. Cancelled, Refunded, Not started. Photo: enamel mug with pencils
   - Moss & Mortar, #f4b6c2, text #4a1b28, tint #fbe4e9, Fredoka. 2 items. CH-000084. Nov 27, 2026. Pothos in a clay pot, Snake plant. $76.56. Confirmed, Paid, Delivered. Photos: pothos, snake plant
   - Byte Bazaar, #7c3aed, white text, tint #ece3fd, Silkscreen. 1 item. CH-000079. Nov 25, 2026. Heated mug warmer. $42.36. Expired, Unpaid, Not started. Photo: mug on a desk warmer
3. One solid #1b1a3a panel with white text, "Still in your cart". On the left, two large paper bags on a shelf: Northwind Knits in #0f766e, "2 items, $92.00 excl. tax", and Salt Lane Tea in #c9e4ca, "1 item, $18.00 excl. tax". On the right: "Each bag is its own order. Pay for one at a time." and a large #ffc531 pill "Go to cart".
4. Footer, as on the Cart page.

STATUS BADGES
Small white pills with a 1.5px outline, an icon and a label in sentence case. Order: Confirmed (check), Cancelled (cross), Expired (empty hourglass). Payment: Paid (filled circle with a check), Unpaid (empty circle), Refunded (turning arrow). Delivery: Not started (empty circle), Shipped (truck), Delivered (box with a check). Cancelled, Expired and Refunded are #5a5878, the others #1b1a3a. No green, yellow or blue badges.

DO NOT ADD
A sum of all orders, "Buy again", "Track package", tracking numbers, delivery dates, reviews or stars, invoices, a search field, filters, the platform fee, a second marigold button, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Order details

```text
Design the Order details page a shopper sees on CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the header, awning, shop windows, status badges and footer from the approved My orders page, and the receipt from the approved Payment result page. The cart count is 3.

GOAL
Mona checks order CH-000123 from Copper Kettle: what she bought, where it goes, what she paid and how far it is. The store hasn't started on it, so she can still cancel and get all her money back.

LOOK: RICH AND FULL
- The page feels like standing at the shop's counter: the store's bold color, large product photos and large type. It must never look like plain text on a grey background.
- Every image is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in solid color areas or white panels with 16px corners and 32px inside padding, standing on 12px #1b1a3a bars. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px, between panels in a row 24px. No empty area is taller than 96px. Panels in the same row have equal height.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

PAGE, from top to bottom
1. Awning, full page width, blue stripes #2234c9 and #2b3fd8 with a scalloped edge. On the left in white: link "Back to my orders", a very large heading "Order CH-000123", and "From Copper Kettle, placed on Dec 12, 2026 at 3:12 PM". Below, three labeled badges: Order: Confirmed. Payment: Paid. Delivery: Not started. On the right: a large #c8461e paper bag with "Copper Kettle" in white, with mugs and bowls peeking out.
2. "Where your order is", full-width panel in solid #dfe3ff: a wide track with four large steps joined by a thick line. Each has a big icon in a 72px circle and a label: Not started (current, #1b1a3a fill, white icon), Processing, Shipped, Delivered (white circles with a #1b1a3a outline). Under the track: "Copper Kettle has your order and hasn't started on it yet." The track has no buttons.
3. The shop window, full content width:
   - A 72px name band in #c8461e with "Copper Kettle" in large white Big Shoulders Display, and a white outlined pill "Visit store" at the end
   - A window in #fbe1d6 with 12px #c8461e side frames, standing on a 12px #1b1a3a bar. Two columns of equal height:
     - Left, two thirds wide, a white panel "What you bought", with "3 items" at the end. Two rows with 160px photos, the name in large type, the option, the quantity and unit price, and the line total in bold at the end:
       - Speckled stoneware mug, 350 ml, 2 × $26.00, $52.00
       - Ramen bowl, 1 L, 1 × $34.00, $34.00
     - Right, one third wide, a white panel like a paper receipt, "What you paid": Subtotal $86.00. Shipping $15.00. Tax (14%) $12.04. A 2px line. Total $113.04 in very large type. "Paid on Dec 12, 2026"
4. Two panels in one row, equal width:
   - White, "Shipping to", with a large pin icon. In large type, one line each: "Mona Hassan", "12 Harbour Street", "Apt 4", "Alexandria 21500", "Egypt".
   - Solid #1b1a3a with white text, "What happened", a vertical timeline with icons in circles, newest first. Each has a bold title, who did it and the time:
     - "Order confirmed", CommerceHub, Dec 12, 3:15 PM
     - "Payment received", Stripe, Dec 12, 3:15 PM
     - "Order placed", You, Dec 12, 3:12 PM
5. One full-width white panel, one row: a large turning arrow icon, then "Need to cancel?" in large type with "You can cancel until Copper Kettle starts processing the order. You get the full $113.04 back." At the end, a pill with a #b42318 outline and #b42318 text: "Cancel and refund".
6. Footer, as on the Cart page.

DO NOT ADD
Tracking numbers, delivery companies, delivery dates, the platform fee, the seller's share, partial refunds, returns, invoice downloads, card numbers, "Buy again", a message to the store, reviews or stars, maps, the SKU, any #ffc531 button, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The page looks empty. Put every section in a solid color area, a shop window or a white panel, make photos and numbers about 30% larger, and reduce the space between sections to 56px.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit product photo that fills its frame.` |
| Columns end at different heights | `Make the windows and panels in each row end at the same height by enlarging the photos and spacing the content evenly. Do not leave blank space at the bottom.` |
| My orders becomes a table | `Show each order as a shop window in its store's color and tint, two per row, with a large photo on the left and a white panel on the right.` |
| The three statuses become one | `Show three separate statuses on every order: Order, Payment, Delivery.` |
| Badges are green, yellow and red | `Make all badges white with a #1b1a3a outline and a distinct icon. Cancelled, Expired and Refunded use #5a5878.` |
| The delivery steps look like buttons | `The track only shows where the order is. Remove buttons and hover effects from the four steps.` |
| Tracking numbers or delivery dates appear | `Remove tracking numbers, delivery companies and delivery dates.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The pages look full: shop windows, color areas and photos, with no large blank spaces
- [ ] Every image is a real-looking photo
- [ ] My orders shows six orders, newest first, each in its store's color and typeface
- [ ] Order, Payment and Delivery are three separate statuses, and work without color
- [ ] The total of CH-000123 is $113.04 on both pages
- [ ] No platform fee and no seller's share anywhere
- [ ] My orders has one marigold button, "Go to cart". Order details has none
- [ ] "Cancel and refund" is easy to find, but not the loudest thing on the page

## Save the results

Export the HTML to:

- `screens/user_dashboard_screens/orders/code.html`
- `screens/user_dashboard_screens/order-details/code.html`
