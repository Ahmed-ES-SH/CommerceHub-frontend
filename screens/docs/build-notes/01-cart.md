# Build notes 1: Cart

For the developer, **not for Stitch**. This is the agreed content for the states, mobile layout and Arabic text of these pages. It was first written as design prompts, so it describes screens, but no separate designs are needed.

## Cart with problems

```text
Create a new screen: a copy of the approved Cart page where some items have problems. Keep the layout, styles and everything not mentioned here exactly the same. The header cart count is now 5.

1. Copper Kettle, quantity reduced. The mug now has quantity 1 and total $26.00. Under its name: "Only 1 left, so we changed the quantity from 2 to 1." The plus button is disabled. The bag says 2 items and the subtotal is $60.00.

2. Northwind Knits, sold out item. The beanie's photo is faded. In place of the stepper and line total: "Sold out" in #b42318. Under its name: "Not included in the subtotal." The bag still says 2 items and the subtotal is $64.00. "Check out" is disabled, with this text below it: "Remove the sold out item to check out this bag."

3. Salt Lane Tea, store unavailable. Above its items: "Salt Lane Tea is unavailable right now. Its items stay in your cart, but you can't check out." The steppers and "Check out" are disabled. "Remove" still works.

Put each message next to the thing it is about. Every message is text, with an icon if useful, never color alone. Disabled controls are at 50% opacity. Messages stay at full strength so they are easy to read.

Do not add a page-wide error banner or popups.
```

## After sign in

```text
Create a new screen: a copy of the approved Cart page (the version without problems) as it looks right after the shopper signs in. Items they added before signing in were combined with their saved cart.

- In the header, replace "Sign in" with "Account".
- Remove the text "You'll sign in first." from all three stores.
- Between the heading and the first store, add one notice: white background, 2px #1b1a3a outline, 14px corners, no shadow.
  Title: "We combined your two carts"
  Text: "Some items changed:"
  List:
  - "Speckled stoneware mug: quantity is now 2, because only 2 are left."
  - "Bud vase: removed, because it is sold out."
  A "Got it" text button closes the notice.

Keep everything else the same.
```

## Empty cart

```text
Create a new screen: the Cart page when it is empty. Keep the same header, heading and footer. The cart count badge shows 0. Remove the line below the heading and all store sections.

In their place, show one area with a 2px dashed #d3d6e3 outline and 14px corners:
- A simple line drawing of an empty shopping bag in #1b1a3a
- Title: "Your cart is empty"
- Text: "Add something and that store packs a bag for it here."
- Main pill button, #ffc531 with #1b1a3a text: "Browse stores"
- Text link: "See featured products"

Do not add product suggestions.
```

## Mobile

```text
Create a mobile version of the approved Cart page (the version without problems), 360px wide, with the same content and data.

- Header: logo, language switch and cart only.
- Each store section becomes one column: the bag first, smaller, standing on its shelf, then the store's items, then the subtotal and a full-width "Check out" button.
- Each item: photo on the left. On the right: name, option and price, then a row with the stepper and the line total, then "Remove".
- Every button and stepper control is at least 44px tall.
- Nothing scrolls sideways.

Do not add a sticky bottom bar or a combined total.
```

## Arabic

```text
Create an Arabic version of the approved desktop Cart page, right-to-left. Mirror the whole layout: the bag column moves to the right, the items to the left, and the header starts from the right.

FONTS
Headings use Lalezar. All other text uses Readex Pro with line height 1.75. No letter spacing on Arabic text.

DO NOT MIRROR OR TRANSLATE
The logo, product photos, bag drawings, store names, product names and product options. They stay as they are, in English.

Use Western digits. Write prices like this: 86.00 US$

ARABIC TEXT
- Header: المختارات، المتاجر، بِع على CommerceHub، تسجيل الدخول، السلة
- Your cart: سلتك
- Each store packs its own bag. Check out one bag at a time: كل متجر يجهّز كيسه. ادفع لكيس واحد في كل مرة.
- 3 items: 3 قطع
- 2 items: قطعتان
- 1 item: قطعة واحدة
- excl. tax: غير شامل الضريبة
- excl. tax and shipping: غير شامل الضريبة والشحن
- Check out: ادفع
- You'll sign in first: ستسجّل الدخول أولًا.
- Remove: إزالة
- Footer: CommerceHub مشروع تجريبي ضمن معرض أعمال. يعمل الدفع في وضع الاختبار من Stripe، وتعود البيانات التجريبية إلى حالتها الأولى كل ليلة.
```
