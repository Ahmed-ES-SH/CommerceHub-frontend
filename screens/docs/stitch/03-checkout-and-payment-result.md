# Brief 3: Checkout and Payment result

Screens C2 and C3 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P0.

**This brief asks for two pages, nothing more:**

1. Checkout
2. Payment result

Each page is one normal web page in English. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Use the same Stitch project ("CommerceHub website"), with `DESIGN.md` already imported. The prompts reuse the header, footer and shopping bag from the approved Cart page.
2. Attach one screenshot of the built sign-in page (`/en/login`), so Stitch copies its form fields and its white card.

Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Checkout

```text
Design a Checkout page for CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the header, awning, bags and footer from the Cart page in this project. The attached screenshot shows the form fields. In the header, "Sign in" becomes "Account". The cart count is 6.

GOAL
The shopper pays for the bag of one store, Copper Kettle. They enter an address, check the total and continue to the payment page.

LOOK: RICH AND FULL
- The page feels like a lively shopping street: bold color bands, real product photos and large type. It must never look like a plain form on a grey background.
- Every image is a realistic, well-lit product photo that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in solid color areas or white panels with 16px corners, standing on a 12px #1b1a3a bar. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px. No empty area is taller than 96px. Columns side by side end at about the same height.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

1. AWNING, full page width
Blue stripes with a scalloped edge, as on the Cart page. White text: link "Back to cart", large heading "Check out your Copper Kettle bag", and "Your other bags stay in your cart."

2. TWO COLUMNS
LEFT, 700px, two white panels on #1b1a3a bars:
- "Shipping address". Large fields, 52px tall, 10px corners, label above, filled in: Recipient name Mona Hassan. Address 12 Harbour Street. Apartment or floor (optional) Apt 4. City Alexandria and Postal code 21500 side by side. State or region (optional) and Country Egypt side by side. Phone (optional).
- "What happens next", three steps in a row with large numbers in circles: 1 "Pay on Stripe's secure page". 2 "We confirm your order here". 3 "Copper Kettle packs and ships it".

RIGHT, 500px, the Copper Kettle shop window, as tall as the left column:
- Name band in #c8461e with "Copper Kettle" in large white Big Shoulders Display. Window in #fbe1d6 with #c8461e side frames, standing on a 12px #1b1a3a bar.
- A large #c8461e paper bag with mugs and bowls peeking out of the top
- A white panel like a receipt:
  - Items with 80px photos: Speckled stoneware mug, 2 × $26.00, $52.00. Ramen bowl, 1 × $34.00, $34.00. Link "Edit cart".
  - Field "Coupon code" with an outlined "Apply" pill
  - Subtotal $86.00
  - Shipping $15.00, with "Free when your items come to $300 or more after discounts."
  - Tax (14%) $12.04
  - Total $113.04, very large, under a 2px line
  - Full-width, 56px tall #ffc531 pill: "Continue to payment"
  - Small text: "You'll pay on Stripe's secure page, then come back here."
- A #dfe3ff strip with an info icon: "Demo: no real money is charged. Use the test card 4242 4242 4242 4242."

DO NOT ADD
Card number fields, payment methods, items or totals from other stores, delivery dates, shipping options, saved addresses, a progress bar, drop shadows, gradients, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Payment result

```text
Design a Payment result page for CommerceHub, in the same project and style as the Checkout page. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Same header and footer. The cart count is now 3.

GOAL
The shopper has paid. They see that the order is confirmed, what they bought, and that other bags are waiting in the cart.

LOOK: RICH AND FULL
- The page feels like a lively shopping street: bold color bands, real product photos and large type. It must never look like a plain form on a grey background.
- Every image is a realistic, well-lit product photo that fills its frame. No grey boxes, empty frames or placeholder icons.
- Main content sits in solid color areas or white panels with 16px corners, standing on a 12px #1b1a3a bar. The page background #eef0f5 shows only as narrow gaps.
- Space between sections is 56px. No empty area is taller than 96px. Columns side by side end at about the same height.
- Text #1b1a3a, secondary text #5a5878. Content is 1240px wide, centered. Text font Familjen Grotesk, large headings Anybody, extra wide and heavy.

1. AWNING, full page width, taller than on the other pages
Blue stripes with a scalloped edge. On the left in white: a large check mark in a circle, a very large heading "Your order is confirmed", and "Copper Kettle has your order and will get it ready to ship." On the right: a large #c8461e Copper Kettle paper bag, with mugs and bowls peeking out, standing on a #1b1a3a bar.

2. FACTS BAND
One solid #1b1a3a panel with three large facts in white: Order number CH-000123. Date Dec 12, 2026. Payment Paid.

3. TWO COLUMNS of equal height, white panels on #1b1a3a bars
- Left, 760px, "What you bought": two rows with 120px photos on #fbe1d6. Speckled stoneware mug, 350 ml, 2 × $26.00, $52.00. Ramen bowl, 1 L, 1 × $34.00, $34.00. Below, "Shipping to": Mona Hassan, 12 Harbour Street, Apt 4, Alexandria 21500, Egypt, with a pin icon.
- Right, 440px, "Receipt": Subtotal $86.00. Shipping $15.00. Tax (14%) $12.04. Total $113.04, very large, under a 2px line.

4. "STILL IN YOUR CART"
Two shop windows side by side. Each has a name band, a tinted window, a paper bag in the store's color, small product photos, the item count and the subtotal with "excl. tax":
- Northwind Knits, #0f766e, tint #d5ece8, font Zilla Slab. 2 items, $92.00. Photos: hoodie, beanie
- Salt Lane Tea, #c9e4ca with dark text #1c3b22, tint #e8f3e8, font Young Serif. 1 item, $18.00. Photo: tea tin
Below them, a large #ffc531 pill "Go to cart" and an outlined pill "Keep shopping".

DO NOT ADD
Confetti, drawings of people, delivery dates, tracking numbers, invoice downloads, "We sent you an email", reviews, drop shadows, gradients, all-caps labels, arrows on buttons.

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
| Card fields appear | `Remove all card and payment method fields. The shopper pays on Stripe's page after pressing "Continue to payment".` |
| Other stores appear in Checkout | `Show only Copper Kettle's items. The total is $113.04.` |
| Two marigold buttons appear together | `Only the main button is #ffc531. Every other button has a 2px #1b1a3a outline and no fill.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The page looks full: color areas, panels and photos, with no large blank spaces
- [ ] Every image is a real-looking photo
- [ ] Checkout shows only Copper Kettle's items, and no card fields
- [ ] The total is $113.04 on both pages
- [ ] Each page has one marigold button

## Save the results

Export the HTML to:

- `screens/website_screens/checkout/code.html`
- `screens/website_screens/payment-result/code.html`
