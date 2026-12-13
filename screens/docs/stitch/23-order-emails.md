# Brief 23: Order emails

Emails E1 and E2 from [SCREENS-BRIEF.md](../SCREENS-BRIEF.md). Priority P1.

**This brief asks for two pages, nothing more:**

1. Order confirmation email
2. Order cancelled and refunded email

Each page is one normal web page in English, showing one email. Mobile, tablet and Arabic are handled later in the code.

## Before you start

1. Create a **new** Stitch project called "CommerceHub emails". Choose **web**, not mobile app.
2. Import `DESIGN.md`.
3. Attach two screenshots to the first prompt: the top of the built home page (`/en`), which shows the logo, the blue awning and the shopfronts, and your approved Payment result page from brief 3.

Every email uses the frame from the first prompt (top bar, awning strip, footer), so get it right before you continue. Paste the first prompt, fix the result until it looks right, then paste the second.

## Prompt 1: Order confirmation email

```text
Design the Order confirmation email page of CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the logo and store colors from the attached screenshots.

GOAL
Mona has just paid. She sees that her order is confirmed, what she bought, what she paid and where it goes.

LOOK: RICH AND FULL
- One email, exactly 640px wide, centered on a 1440px page with a plain #eef0f5 background. It looks like the email opened in a desktop mail app, but without the mail app around it. The sides stay empty.
- Inside the 640px it is bold and colorful: solid color bands, large photos, very large type. It must never look like plain text.
- Bands touch each other and fill the full 640px, with 32px inside padding. No empty area inside the email is taller than 48px.
- Simple enough for mail apps: one main column of straight rectangular bands, at most three cells side by side. Nothing overlaps. No text on top of photos.
- Every image is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes.
- Text #1b1a3a, secondary text #5a5878, 17px Familjen Grotesk. Headings and big numbers use Anybody, extra wide and heavy.

EMAIL, from top to bottom
1. Top bar: 64px, #1a2aa8. White CommerceHub logo at the start, "Order confirmation" in white at the end.
2. Awning strip: 32px tall, plain vertical stripes of #2234c9 and #2b3fd8, straight bottom edge.
3. Solid #2234c9 band, white text. Heading, 48px: "Your order is confirmed". Below: "Thanks, Mona. Copper Kettle has your order and will pack it for shipping." A large #ffc531 pill, 52px tall: "See order".
4. #dfe3ff band, three equal cells. Each has a small label and a large bold value: "Order number" CH-000123. "Date" Dec 12, 2026. "Payment" Paid, with a check icon.
5. The store's window, the largest part of the email:
   - A 72px #c8461e band with "Copper Kettle" in large white Big Shoulders Display. At the end, a white outlined pill: "Visit store".
   - Below it, a #fbe1d6 area with 12px side frames in #c8461e. Two white panels with 16px corners, stacked. Each has a 200px square photo at the start and text beside it:
     - Photo of a speckled oat mug. "Speckled stoneware mug" in large type, "350 ml", "2 × $26.00", and $52.00 in large bold type
     - Photo of a deep ramen bowl. "Ramen bowl" in large type, "1 L", "1 × $34.00", and $34.00 in large bold type
   - A 12px #1b1a3a bar closes the window at the bottom.
6. Two cells side by side, equal height:
   - Left, 340px, white, "What you paid", like a receipt: Subtotal $86.00. Shipping $15.00. Tax (14%) $12.04. Then a 2px line, "Total", and $113.04 in 44px type.
   - Right, 300px, solid #1b1a3a with white text, "Shipping to", with a large pin icon. In large type, one line each: "Mona Hassan", "12 Harbour Street", "Apt 4", "Alexandria 21500", "Egypt".
7. "What happens next", #dfe3ff band with three rows. Each has a 56px #1b1a3a square with a large white number, a bold title and one line of text:
   - 1 "Copper Kettle packs your order". "It gets the items above ready to send."
   - 2 "Copper Kettle ships it". "It goes to the address above."
   - 3 "You follow it online". "Your order page shows each step: processing, shipped, delivered."
8. White band: "Changed your mind?" in large type. "You can cancel on your order page and get the full $113.04 back, until Copper Kettle starts processing the order."
9. Footer: solid #1b1a3a, #c9cbe0 text. White logo. "You get this email because you placed an order on CommerceHub." "CommerceHub is a portfolio demo. Payments run in Stripe test mode, so no real money was charged." A white underlined link: "My orders".

DO NOT ADD
A mail app window, inbox list, sender line or reply buttons. Delivery dates, tracking numbers, card numbers, other products to buy, coupons, reviews, social media icons, an unsubscribe link, a second marigold button, drop shadows, gradients, scalloped edges, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Prompt 2: Order cancelled and refunded email

```text
Design the Order cancelled and refunded email page of CommerceHub, a marketplace of many small independent stores. Web, light theme. Follow the imported DESIGN.md for colors, fonts and shapes. Where its spacing or card rules differ from this prompt, follow this prompt. Reuse the top bar, awning strip, store window and footer from the approved Order confirmation email in this project.

GOAL
Nour cancelled an order. Nour sees at once that all the money was sent back, why, and that there is nothing left to do.

LOOK: RICH AND FULL
- One email, exactly 640px wide, centered on a 1440px page with a plain #eef0f5 background, without a mail app around it. The sides stay empty.
- As bold and colorful as the approved Order confirmation: solid color bands, a large photo, one huge amount. Calm and clear, never alarming. It must never look like plain text.
- Bands touch each other and fill the full 640px, with 32px inside padding. No empty area inside the email is taller than 48px.
- Simple enough for mail apps: one main column of straight rectangular bands, at most three cells side by side. Nothing overlaps. No text on top of photos.
- The photo is a realistic, well-lit photo of handmade pottery that fills its frame. No grey boxes.
- Text #1b1a3a, secondary text #5a5878, 17px Familjen Grotesk. Headings and big numbers use Anybody, extra wide and heavy.

EMAIL, from top to bottom
1. The same top bar, with "Order cancelled" at the end, and the same awning strip.
2. Solid #2234c9 band, white text. Heading, 48px: "Your order is cancelled and refunded". Below: "Hi Nour. We sent the full amount back to the card you paid with." A large #ffc531 pill, 52px tall: "See order".
3. Solid #1b1a3a band, white text, the strongest part of the email: "Refunded in full" in large type, then $44.64 in 96px type, then "Sent back on Dec 8, 2026". A large turning-arrow icon at the end.
4. #dfe3ff band, three equal cells, each with a small label and a large bold value: "Order number" CH-000112. "Ordered" Dec 7, 2026. "Cancelled" Dec 8, 2026.
5. Two white cells side by side, equal height, with a 1px #d3d6e3 line between them. Each starts with a 48px line icon and a large title:
   - "Why it was cancelled": "You cancelled this order before Copper Kettle started processing it."
   - "What happens next": "Your bank adds the money to your account, usually within 5 to 10 business days. Nothing will be shipped, and you don't need to do anything."
6. The store's window:
   - A 72px #c8461e band with "Copper Kettle" in large white Big Shoulders Display
   - Below it, a #fbe1d6 area with 12px side frames in #c8461e, holding one white panel with 16px corners. At the start, a 240px square photo of a speckled oat mug. Beside it: "Speckled stoneware mug" in large type, "350 ml", then a receipt: "1 × $26.00" $26.00. Shipping $15.00. Tax (14%) $3.64. A 2px line, then "Refunded" $44.64 in large bold type.
   - A 12px #1b1a3a bar closes the window at the bottom.
7. #dfe3ff band, text at the start and a button at the end: "Want it after all?" in large type, "You can place a new order at Copper Kettle any time." A #1b1a3a outlined pill: "Visit store".
8. The same footer: "You get this email because you placed an order on CommerceHub." "CommerceHub is a portfolio demo. Payments run in Stripe test mode, so no real money was moved." A white underlined link: "My orders".

DO NOT ADD
A mail app window, inbox list, sender line or reply buttons. Red bands, warning signs, sad faces, card numbers, refund reference numbers, partial refunds, discounts or gifts, a survey, social media icons, an unsubscribe link, a second marigold button, drop shadows, gradients, scalloped edges, all-caps labels, arrows on buttons.

OUTPUT
Design exactly one page: this one, in English, at 1440px wide. Do not create a mobile, tablet, Arabic or right-to-left version, or extra screens for other states.
```

## Quick fixes

Paste one at a time when the result needs it.

| Problem | Prompt |
|---|---|
| The page still looks empty | `The email looks empty. Keep it 640px wide, but make every part a solid color band that fills the 640px, and make photos and numbers about 30% larger. The sides of the page stay empty.` |
| The email fills the whole page | `Make the email exactly 640px wide and center it. Show only the plain #eef0f5 background on both sides.` |
| Images are grey boxes or icons | `Replace every placeholder with a realistic, well-lit photo of handmade pottery that fills its frame.` |
| Columns end at different heights | `Make the cells in each row end at the same height, so their colors form one straight band. Do not leave blank space at the bottom.` |
| A mail app appears around the email | `Remove the mail app window, the inbox, the sender line and the reply buttons. Show only the email.` |
| Shapes overlap, or text sits on photos | `Make every part a plain rectangle in one column. Put text beside photos, never on top, and let nothing overlap.` |
| The awning has scallops or a gradient | `Make the awning a plain 32px strip of vertical #2234c9 and #2b3fd8 stripes with a straight bottom edge.` |
| The refund email looks like an error | `Remove red and warning signs. Use the same blue, dark and light bands as the Order confirmation.` |
| Extra versions appear | `Keep only the English desktop page. Remove the mobile, tablet, Arabic and state screens.` |

## Check before saving

- [ ] The email is 640px wide and centered, with nothing beside it
- [ ] It looks full: color bands, large photos and large numbers, with no large blank spaces inside
- [ ] Every image is a real-looking photo of the right product
- [ ] Only straight bands and cells. Nothing overlaps, and no text sits on a photo
- [ ] The confirmation total is $113.04 and the refund is $44.64
- [ ] The important facts are text, so the email still makes sense without its images
- [ ] Each email has one marigold button: "See order"
- [ ] Both emails have the same top bar, awning strip and footer

## Save the results

Export the HTML to:

- `screens/email_screens/order-confirmation/code.html`
- `screens/email_screens/order-refunded/code.html`
