# Build notes 3: Checkout and Payment result

For the developer, **not for Stitch**. This is the agreed content for the states, mobile layout and Arabic text of these pages. It was first written as design prompts, so it describes screens, but no separate designs are needed.

## Coupon states

The coupon field is real since plan 11 and shows for every signed-in shopper. Its `?mock=coupon*` states are gone. The note about lost free shipping shows when the server's quote says so (`below_free_shipping_notice`). "Apply" is off while the bag has no quote (the input is off only while the bag can't be paid for, so a code can still be corrected), "Pay" is off until the total with the code is there, and a code refused on "Pay" is dropped so that the shopper presses "Pay" again.

```text
Create a new screen: a state sheet for the approved Checkout page. Show only the order summary column, twice side by side, and then a row of small pieces. Keep all styles exactly the same.

SUMMARY A, titled "Coupon applied"
- Items: Dinner plates, set of 4, 4 × $72.00, $288.00. Ramen bowl, 1 × $34.00, $34.00.
- In place of the coupon field: "KILN10, 10% off" with a text link "Remove"
- Subtotal $322.00
- Discount −$32.20
- Shipping $15.00
- Under the shipping line, a clear note with an info icon: "The coupon brings your items to $289.80. Free shipping starts at $300.00, so shipping is now charged."
- Tax (14%) $40.57
- Total $345.37

SUMMARY B, titled "Free shipping"
- The same items without a coupon
- Subtotal $322.00
- Shipping: "Free"
- Tax (14%) $45.08
- Total $367.08

SMALL PIECES, titled "Coupon errors": the coupon field five times, each with a #b42318 border and an error message with an icon under it:
1. "This code isn't valid for Copper Kettle."
2. "This coupon has expired."
3. "This coupon needs a subtotal of $50.00 or more."
4. "You've already used this coupon."
5. "This coupon has reached its limit."
```

## Problems

```text
Create a new screen: a state sheet for the approved Checkout page with six short examples, each with a plain title. Keep all styles exactly the same.

1. "Missing fields": the address form with Address and City empty. Both have a #b42318 border and a message with an icon: "Enter the street address." and "Enter the city."
2. "Cart was combined": a notice at the top of the page, white with a 2px #1b1a3a outline and 14px corners. Title: "We combined your two carts". Text: "Speckled stoneware mug: quantity is now 2, because only 2 are left." Text button: "Got it".
3. "Not enough stock": above the "Continue to payment" button: "Only 1 Ramen bowl is left. Nothing was charged." with a text link "Edit cart".
4. "Store unavailable": replaces the form and summary. Title: "Copper Kettle is unavailable right now". Text: "Its items stay in your cart, but you can't check out." Outlined button: "Back to cart".
5. "Payment page didn't open": above the button: "We couldn't open the payment page. Nothing was charged, and your items are still in your cart." The button now says "Try again".
6. "Opening payment": all fields are locked, and the button shows a small spinner with "Opening the payment page…"

Problem messages use #b42318 with an icon, never color alone. Do not add popups.
```

## Checkout on mobile

```text
Create a mobile version of the approved Checkout page, 360px wide, with the same content.

- Header: logo, language switch and cart only.
- One column in this order: back link, heading, a one-line order summary that opens and closes ("3 items, $113.04"), the address form, the coupon field, the price lines, then the full-width "Continue to payment" button and the two small texts.
- Fields take the full width, except City and Postal code, which stay side by side.
- Fields and buttons are at least 48px tall.
- Nothing scrolls sideways.

Do not add a sticky bottom bar.
```

## Checkout in Arabic

```text
Create an Arabic version of the approved desktop Checkout page, right-to-left. Mirror the whole layout: the address form moves to the right, the order summary to the left, and field labels align right.

FONTS
Headings use Lalezar. All other Arabic text uses Readex Pro with line height 1.75. No letter spacing on Arabic text.

DO NOT MIRROR OR TRANSLATE
The logo, photos, the bag drawing, the store name and product names. Phone and postal code are typed left-to-right. Use Western digits. Write prices like this: 113.04 US$

ARABIC TEXT
- Header: المختارات، المتاجر، بِع على CommerceHub، حسابي، السلة
- Back to cart: العودة إلى السلة
- Heading: ادفع ثمن كيس Copper Kettle
- Below it: تبقى أكياسك الأخرى في سلتك.
- Shipping address: عنوان الشحن
- Recipient name: اسم المستلم
- Address: العنوان
- Apartment or floor (optional): الشقة أو الطابق (اختياري)
- City: المدينة
- Postal code: الرمز البريدي
- State or region (optional): المحافظة أو المنطقة (اختياري)
- Country: الدولة
- Phone (optional): رقم الهاتف (اختياري)
- Field content: منى حسن، 12 شارع الميناء، شقة 4، الإسكندرية، 21500، مصر
- Edit cart: عدّل السلة
- Coupon code: رمز الخصم
- Apply: طبّق
- Subtotal: المجموع الفرعي
- Shipping: الشحن
- Free when your items come to $300 or more after discounts: الشحن مجاني عندما تبلغ قيمة منتجاتك 300.00 US$ أو أكثر بعد الخصم.
- Tax (14%): الضريبة (14%)
- Total: الإجمالي
- Continue to payment: تابع إلى الدفع
- You'll pay on Stripe's secure page, then come back here: ستدفع في صفحة Stripe الآمنة، ثم تعود إلى هنا.
- Demo text: عرض تجريبي: لن يُخصم أي مبلغ حقيقي. استخدم البطاقة التجريبية 4242 4242 4242 4242.
- Footer: use the same Arabic footer text as the Arabic Cart page
```

## The other payment states

```text
Create a new screen: a state sheet for the approved Payment result page with six panels in a grid, each with a plain title. Every panel uses the same style: the Copper Kettle bag on its shelf, a heading, a short text and its buttons. The main button is #ffc531 and the others are outlined.

1. "Confirming"
   Heading: "Confirming your payment". Text: "This usually takes a few seconds. Please keep this page open." A calm progress indicator. No buttons.
2. "Taking longer"
   Heading: "Still confirming your payment". Text: "This is taking longer than usual. Please don't pay again. If your payment went through, your order will be confirmed even if you close this page." Outlined button: "Check again".
3. "Not paid yet"
   Heading: "Your order isn't paid yet". Text: "We're holding your items until 3:45 PM. Total: $113.04." Main button: "Continue payment". Outlined button: "Cancel this order". Small text: "If you cancel, the items stay in your cart."
4. "Expired"
   Heading: "This order has expired". Text: "You weren't charged, and your items are still in your cart." Main button: "Go to cart".
5. "Already paid"
   Heading: "Your payment already went through". Text: "We couldn't cancel order CH-000123 because it is paid. It is now confirmed." Main button: "See order".
6. "Being refunded"
   Heading: "We're refunding your payment". Text: "Your payment arrived after the order expired, so we couldn't accept it. The full amount is going back to your card. You don't need to do anything." Order number CH-000123. Outlined button: "Go to cart".

The tone is calm and clear. Use an icon with each heading. Use #b42318 for none of these, because the shopper has done nothing wrong.
```

## Payment result on mobile

```text
Create a mobile version, 360px wide, of two states from this project, side by side: "Your order is confirmed" with its full content, and "Your order isn't paid yet".

- Header: logo, language switch and cart only.
- One column. The bag is smaller. The facts stack as label and value rows.
- Buttons are full width, stacked, at least 48px tall, with the main one first.
- Nothing scrolls sideways.
```

## Payment result in Arabic

```text
Create an Arabic version of the approved desktop "Your order is confirmed" page, right-to-left, with the layout mirrored.

Headings use Lalezar. All other Arabic text uses Readex Pro with line height 1.75. No letter spacing on Arabic text. Do not mirror or translate the logo, bag drawing, store names, product names or the order number. Use Western digits. Write prices like this: 113.04 US$

ARABIC TEXT
- Header: المختارات، المتاجر، بِع على CommerceHub، حسابي، السلة
- Heading: تم تأكيد طلبك
- Text: وصل طلبك إلى Copper Kettle، وسيجهّزه للشحن.
- Order number: رقم الطلب
- Date: التاريخ، 12 ديسمبر 2026
- Payment, Paid: الدفع، مدفوع
- Shipping address: عنوان الشحن
- Address: منى حسن، 12 شارع الميناء، شقة 4، الإسكندرية 21500، مصر
- Subtotal: المجموع الفرعي
- Shipping: الشحن
- Tax (14%): الضريبة (14%)
- Total: الإجمالي
- Still in your cart: ما زال في سلتك
- 2 items: قطعتان
- 1 item: قطعة واحدة
- Go to cart: اذهب إلى السلة
- Keep shopping: تابع التسوّق
- Footer: use the same Arabic footer text as the Arabic Cart page
```

## Good to know

**For later:** "See order" needs the Order details page (C5, also P1); until it exists, the button can show the confirmed state on this same page. A "We sent you an email" line can be added once order emails exist (P1).
