# Build notes 23: Order emails

For the developer, **not for Stitch**. This is the content for the other versions, narrow screens and Arabic text of these emails, and the rules that all CommerceHub emails share. No separate designs are needed.

## As built (plan 15)

The emails are in `backend/resources/views/mail/`, and their texts in `backend/lang/{en,ar}/order_mail.php`. Where they differ from the designs and from the rest of this file, this section holds:

- **No pictures** in this release (plan 15, D5): no product photos, awning or logo. "CommerceHub" in the top bar is text. Each item has a square in the store's tint with the store's initials in its text color, so the rules under "Images" don't apply yet.
- **A long amount** in the dark band gets smaller type than 64px (narrow) or 96px (wide), so it stays on one line.
- **"You can use your coupon {code} again."** is also left out when the coupon has expired, is off or is used up.
- **"Want it after all?"** is left out of every version when the store can't sell.
- **A late payment of another amount** also ends its receipt with "Order total", then "You paid, and we refunded".
- **A refund that fails after it succeeded** sends both emails: first "refunded", later "delayed".
- **The demo store's confirmation** also says "This is the demo store. Its orders are deleted every night." (`order_mail.php`, `demo_store`; part B, not merged).
- **The delayed email** has its heading and text, "See order", "Still owed to you" with the amount, the three facts and the receipt, which ends with "Still owed to you". It leaves out "Why it was cancelled", "What happens next", the coupon line and "Want it after all?".

| Delayed email | English | Arabic |
|---|---|---|
| Top bar, cancelled order | Order cancelled | طلب ملغى |
| Top bar, late payment | Refund delayed | تأخّر الاسترداد |
| Preview | The refund of {amount} didn't go through. Our team has been alerted. | لم يكتمل استرداد {amount}. وصل تنبيه إلى فريقنا. |
| Text for an expired order (late payment) | Your payment arrived after your order had expired, but the refund of {amount} didn't go through. Our team has been alerted. You don't need to do anything. Your order page shows the latest status. | وصلت دفعتك بعد انتهاء مهلة طلبك، لكن استرداد {amount} لم يكتمل. وصل تنبيه إلى فريقنا، ولا يلزمك فعل أي شيء. تعرض صفحة طلبك آخر حالة. |

## When they are sent

| Email | Sent when | Sent to |
|---|---|---|
| Order confirmation | The payment is verified and the order becomes Confirmed and Paid | The customer |
| Order cancelled and refunded | Stripe confirms the refund, so the payment becomes Refunded | The customer |

- Send from a queued job, after the database change is saved. Each email goes out once per order, also when Stripe sends the same event twice.
- **No email** for an order that ends unpaid, for "Shipped" or "Delivered", and for a new order to the seller. The PRD doesn't list these, so the texts never promise them.
- The language is the recipient's saved language, `users.locale`. Links open the site in the same language (`/en/…` or `/ar/…`). The language of the store or the seller doesn't matter.
- "See order" opens Order details (C5). A signed-out customer signs in first, then lands on the order.

## Subject and preview lines

The preview line is the grey text next to the subject in the inbox. Put it at the very start of the email as hidden text.

| Email | | English | Arabic |
|---|---|---|---|
| Order confirmation | Subject | Order CH-000123 is confirmed | تم تأكيد طلبك CH-000123 |
| | Preview | Copper Kettle has your order. You paid $113.04. | وصل طلبك إلى Copper Kettle. دفعت 113.04 US$. |
| Order cancelled and refunded | Subject | Order CH-000112 is cancelled and refunded | تم إلغاء طلبك CH-000112 وإعادة المبلغ |
| | Preview | We sent $44.64 back to your card. You don't need to do anything. | أعدنا 44.64 US$ إلى بطاقتك. لا يلزمك فعل أي شيء. |

## Order confirmation: other content

- **With a coupon:** add a line under Subtotal, "Discount (KILN10)" −$32.20
- **Free shipping:** the line says "Shipping: Free"
- **Many items:** show every item. From the fourth item on, use 96px photos.
- **Item without a photo:** a square in the store's tint with the store's initials in the store's text color
- **Names, options and prices** come from the order, not from the product page, because products can change later
- **No apartment or state in the address:** leave the line out. Add the phone number as the last line when the customer gave one.

## Cancelled and refunded: the five versions

The layout stays the same. Only these texts change. The designed version is the first one.

| Version | Heading | Why it was cancelled | Differences |
|---|---|---|---|
| **Cancelled by the customer** (`CUSTOMER_CANCELLED`), CH-000112 | Your order is cancelled and refunded | You cancelled this order before Copper Kettle started processing it. | None |
| **Cancelled by the store** (`VENDOR_CANCELLED`) | Copper Kettle cancelled your order | Copper Kettle cancelled this order before processing it. You get the full amount back. | None |
| **Cancelled by CommerceHub** (`ADMIN_CANCELLED`) | We cancelled your order | The CommerceHub team cancelled this order before it was processed. You get the full amount back. | Hide "Want it after all?" when the store is suspended |
| **Late payment** (`ORDER_NOT_PAYABLE`), CH-000121, Salt Lane Tea, $58.32 | Your payment arrived too late | Your order had already expired when the payment arrived, so we couldn't accept it. | Title of this cell: "Why we sent it back". Top bar: "Payment refunded". The third fact is "Expired", not "Cancelled" |
| **Wrong amount** (`AMOUNT_MISMATCH`), CH-000118, Byte Bazaar, $72.26 | We couldn't accept your payment | You paid $72.26, but the order total was $82.26. We cancelled the order and sent your payment back. | Title of this cell: "Why we sent it back". Top bar: "Payment refunded". The big number is what the customer paid, $72.26. The receipt ends with "Order total" $82.26, then "You paid, and we refunded" $72.26 |

Arabic for the same versions:

| Version | Heading | Why |
|---|---|---|
| Customer | تم إلغاء طلبك وإعادة المبلغ | ألغيت هذا الطلب قبل أن يبدأ Copper Kettle تجهيزه. |
| Store | ألغى Copper Kettle طلبك | ألغى Copper Kettle هذا الطلب قبل تجهيزه. أعدنا إليك المبلغ كاملًا. |
| CommerceHub | ألغينا طلبك | ألغى فريق CommerceHub هذا الطلب قبل تجهيزه. أعدنا إليك المبلغ كاملًا. |
| Late payment | وصلت دفعتك متأخرة | كانت مهلة طلبك قد انتهت عندما وصلت الدفعة، فلم نتمكن من قبولها. |
| Wrong amount | لم نتمكن من قبول دفعتك | دفعت 72.26 US$، لكن إجمالي الطلب كان 82.26 US$. ألغينا الطلب وأعدنا دفعتك. |

Subjects for the last two:

- Late payment: "We refunded your payment for CH-000121" / "أعدنا دفعتك عن الطلب CH-000121"
- Wrong amount: "We refunded your payment for CH-000118" / "أعدنا دفعتك عن الطلب CH-000118"

**Coupon lines**, only when the order used one, under "What happens next":

- Cancelled by anyone, or wrong amount: "Your coupon KILN10 can't be used again." / "لا يمكن استخدام رمز الخصم KILN10 مرة أخرى."
- Late payment: "You can use your coupon KILN10 again." / "يمكنك استخدام رمز الخصم KILN10 مرة أخرى." Leave this line out when the customer already used it on a newer order.

**When the refund fails** (`refund_failed`), send this text instead, so the customer still hears that the order ended. See PRD OQ-33.

- Subject: "Your refund for CH-000119 is delayed" / "تأخّر استرداد مبلغ طلبك CH-000119"
- Heading: "Your refund is delayed" / "تأخّر استرداد مبلغك"
- Text: "Your order is cancelled, but the refund of $87.96 didn't go through. Our team has been alerted. You don't need to do anything. Your order page shows the latest status." / "تم إلغاء طلبك، لكن استرداد 87.96 US$ لم يكتمل. وصل تنبيه إلى فريقنا، ولا يلزمك فعل أي شيء. تعرض صفحة طلبك آخر حالة."
- The dark band says "Still owed to you" / "ما زال مستحقًا لك" with the amount

## Plain-text versions

Send a plain-text part with every email. Text in braces is replaced by a full web address.

### Order confirmation, English

```text
Your order is confirmed

Thanks, Mona. Copper Kettle has your order and will pack it for shipping.

See order: {order page}

Order number: CH-000123
Date: Dec 12, 2026
Payment: Paid

COPPER KETTLE
2 x Speckled stoneware mug, 350 ml, $26.00 each: $52.00
1 x Ramen bowl, 1 L, $34.00 each: $34.00

Subtotal: $86.00
Shipping: $15.00
Tax (14%): $12.04
Total: $113.04

Shipping to
Mona Hassan
12 Harbour Street
Apt 4
Alexandria 21500
Egypt

What happens next
1. Copper Kettle packs your order.
2. Copper Kettle ships it to the address above.
3. You follow it online. Your order page shows each step.

Changed your mind?
You can cancel on your order page and get the full $113.04 back, until Copper Kettle starts processing the order.

You get this email because you placed an order on CommerceHub.
CommerceHub is a portfolio demo. Payments run in Stripe test mode, so no real money was charged.
My orders: {my orders page}
```

### Order confirmation, Arabic

```text
تم تأكيد طلبك

شكرًا يا Mona. وصل طلبك إلى Copper Kettle، وسيجهّزه للشحن.

اعرض الطلب: {order page}

رقم الطلب: CH-000123
التاريخ: 12 ديسمبر 2026
الدفع: مدفوع

Copper Kettle
2 × Speckled stoneware mug, 350 ml، سعر القطعة 26.00 US$: 52.00 US$
1 × Ramen bowl, 1 L، سعر القطعة 34.00 US$: 34.00 US$

المجموع الفرعي: 86.00 US$
الشحن: 15.00 US$
الضريبة (14%): 12.04 US$
الإجمالي: 113.04 US$

الشحن إلى
Mona Hassan
12 Harbour Street
Apt 4
Alexandria 21500
مصر

ما الذي يحدث بعد ذلك
1. يجهّز Copper Kettle طلبك.
2. يشحنه Copper Kettle إلى العنوان أعلاه.
3. تتابعه على الموقع. تعرض صفحة طلبك كل خطوة.

غيّرت رأيك؟
يمكنك إلغاء الطلب من صفحته واسترداد 113.04 US$ كاملة، ما دام Copper Kettle لم يبدأ تجهيزه.

وصلتك هذه الرسالة لأنك أرسلت طلبًا على CommerceHub.
CommerceHub مشروع تجريبي ضمن معرض أعمال. يعمل الدفع في وضع الاختبار من Stripe، فلم يُخصم أي مبلغ حقيقي.
طلباتي: {my orders page}
```

### Order cancelled and refunded, English

```text
Your order is cancelled and refunded

Hi Nour. We sent the full amount back to the card you paid with.

See order: {order page}

Refunded in full: $44.64
Sent back on Dec 8, 2026

Order number: CH-000112
Ordered: Dec 7, 2026
Cancelled: Dec 8, 2026

Why it was cancelled
You cancelled this order before Copper Kettle started processing it.

What happens next
Your bank adds the money to your account, usually within 5 to 10 business days. Nothing will be shipped, and you don't need to do anything.

COPPER KETTLE
1 x Speckled stoneware mug, 350 ml: $26.00
Shipping: $15.00
Tax (14%): $3.64
Refunded: $44.64

Want it after all?
You can place a new order at Copper Kettle any time: {store page}

You get this email because you placed an order on CommerceHub.
CommerceHub is a portfolio demo. Payments run in Stripe test mode, so no real money was moved.
My orders: {my orders page}
```

### Order cancelled and refunded, Arabic

```text
تم إلغاء طلبك وإعادة المبلغ

مرحبًا Nour. أعدنا المبلغ كاملًا إلى البطاقة التي دفعت بها.

اعرض الطلب: {order page}

المبلغ المُعاد كاملًا: 44.64 US$
أُعيد في 8 ديسمبر 2026

رقم الطلب: CH-000112
تاريخ الطلب: 7 ديسمبر 2026
تاريخ الإلغاء: 8 ديسمبر 2026

لماذا أُلغي الطلب
ألغيت هذا الطلب قبل أن يبدأ Copper Kettle تجهيزه.

ما الذي يحدث بعد ذلك
يضيف البنك المبلغ إلى حسابك، عادةً خلال 5 إلى 10 أيام عمل. لن يُشحن أي شيء، ولا يلزمك فعل أي شيء.

Copper Kettle
1 × Speckled stoneware mug, 350 ml: 26.00 US$
الشحن: 15.00 US$
الضريبة (14%): 3.64 US$
المبلغ المُعاد: 44.64 US$

ما زلت تريده؟
يمكنك إرسال طلب جديد إلى Copper Kettle متى شئت: {store page}

وصلتك هذه الرسالة لأنك أرسلت طلبًا على CommerceHub.
CommerceHub مشروع تجريبي ضمن معرض أعمال. يعمل الدفع في وضع الاختبار من Stripe، فلم يتحرك أي مبلغ حقيقي.
طلباتي: {my orders page}
```

## Rules for mail apps (all emails)

The exported HTML is a visual reference. Rebuild it by hand with the rules below.

**Layout**

- Use nested tables with `role="presentation"` and inline styles. No flexbox or grid: Outlook for Windows (2007 to 2019) supports neither.
- 640px outer table. Set background colors on table cells (`bgcolor` and inline style). No background images: the same Outlook ignores them in CSS.
- Use physical spacing (`padding-left`, `padding-right`). Gmail and Outlook ignore `padding-inline` and `margin-inline`. This is an exception to the "logical properties only" rule in AGENTS.md, so the Arabic template swaps the sides itself.
- Outlook for Windows ignores `border-radius`, so pills and panels become square there. That is fine.
- Buttons are links inside a colored table cell, with real text, never an image. Minimum height 48px.
- Keep the HTML under 100 KB. Gmail cuts longer emails at about 102 KB and hides the rest behind a link.

**Fonts**

- Web fonts load mainly in Apple Mail. Gmail and Outlook show the fallback, so check every email with fallback fonts first.

| Use | Font list |
|---|---|
| Headings, big numbers | Anybody, "Arial Black", Arial, sans-serif |
| Text | "Familjen Grotesk", Arial, sans-serif |
| Arabic headings | Lalezar, Tahoma, Arial, sans-serif, bold |
| Arabic text | "Readex Pro", Tahoma, Arial, sans-serif |
| Copper Kettle's name | "Big Shoulders Display", Impact, "Arial Narrow", sans-serif |
| Other store typefaces | Slab and Serif: Georgia, serif. Typewriter: "Courier New", monospace. Rounded: "Trebuchet MS", sans-serif. Pixel: "Courier New", monospace, bold |

- Outlook for Windows can fall back to Times New Roman when it meets a web font. Give it its own font list in an Outlook-only style block.

**Images**

- Use PNG or JPEG with full `https` addresses. Outlook for Windows doesn't show WebP, and inline SVG doesn't work in Gmail or Outlook. The PRD stores product photos only as WebP, so the backend needs a JPEG copy for emails.
- Export images at twice the shown size and set `width` and `height` on each one.
- The awning is one 1280 × 64px PNG, shown at 640 × 32px. Give its cell the color #2234c9, so a blue band stays when images are blocked.
- Alt texts:

| Image | English | Arabic |
|---|---|---|
| Logo | CommerceHub | CommerceHub |
| Awning, icons | Empty alt text, because they only decorate | Same |
| Product photo | The product name, as ordered | Same, in the seller's language |

- A seller can replace or delete a photo later, and old emails then show the alt text. Style it: 17px, bold, in the store's text color.
- With all images blocked, every fact, amount and button must still be readable.

**Dark mode**

- The product has no dark theme, so emails don't get a dark design. They must only survive the colors that mail apps change by themselves.
- Add `color-scheme: light` and `supported-color-schemes: light`. Apple Mail and most Outlook apps read dark mode styles. Gmail ignores them and may recolor the email.
- Set both a text color and a background color on every cell, so text never ends up dark on dark.
- Use the white logo with the #1a2aa8 bar color baked into the PNG, not a transparent one. Icons get a solid background too.
- Check the #c8461e band and the #ffc531 button in Gmail on a phone with dark mode on.

**Sending**

- Sender name: "CommerceHub". Add no unsubscribe link, because these emails follow something the person did.
- No tracking pixels and no tracked links.
- Show dates without a time, because the email doesn't know the reader's time zone.
- Never put card numbers, payment references or the reason codes above in an email.

## Mobile

- The email is one fluid table: 640px at most, 100% of the screen below that. Test at 360px.
- Below 640px, side padding is 20px, the heading is 34px, the refund amount is 64px, and text stays 17px
- Cells side by side stack: receipt, then address. "Why" first, then "What happens next". The three facts become three rows, with the label at the start and the value at the end.
- Product photos shrink to 112px and stay beside their text
- "See order" takes the full width, at least 48px tall
- "Visit store" moves under the store name when both don't fit
- Stack with `display: inline-block` cells and a maximum width, so it also works in apps that ignore media queries

## Arabic

Build a second template, right-to-left. Set `lang="ar"` and `dir="rtl"` on the `html` element, and `dir="rtl"` again on the outer table and every text cell, because some apps drop the first one. Swap all left and right padding and alignment by hand.

- The logo moves to the right, and photos sit to the right of their text. The receipt is on the right and the address on the left. Amounts align left.
- Headings have line height 1.25, text 1.75. No letter-spacing.
- Order numbers, prices, store names, product names, people's names and addresses keep their own script. Wrap each in a `span` with its own `dir`, so punctuation stays in place.
- Western digits. Write prices like this: 113.04 US$
- The logo, awning and photos are not mirrored

The plain-text versions above hold most of the Arabic. The remaining texts:

| English | Arabic |
|---|---|
| Order confirmation (top bar) | تأكيد الطلب |
| Order cancelled (top bar) | طلب ملغى |
| Payment refunded (top bar) | دفعة مُستردة |
| See order | اعرض الطلب |
| Visit store | زُر المتجر |
| What you paid | ما دفعته |
| Shipping to | الشحن إلى |
| Discount (KILN10) | الخصم (KILN10) |
| Shipping: Free | الشحن: مجاني |
| Copper Kettle packs your order. It gets the items above ready to send. | يجهّز Copper Kettle طلبك. يحضّر القطع أعلاه للإرسال. |
| Copper Kettle ships it. It goes to the address above. | يشحنه Copper Kettle. يُرسَل إلى العنوان أعلاه. |
| You follow it online. Your order page shows each step: processing, shipped, delivered. | تتابعه على الموقع. تعرض صفحة طلبك كل خطوة: قيد التجهيز، تم الشحن، تم التوصيل. |
| Refunded in full | أُعيد المبلغ كاملًا |
| Expired (third fact) | انتهت المهلة |
| Why we sent it back | لماذا أعدنا الدفعة |
| Order total | إجمالي الطلب |
| You paid, and we refunded | ما دفعته وأعدناه إليك |

## Good to know

**Sample data:** Mona, Nour and their orders are invented. The totals follow the tax and shipping rules. Nour's refund date, Dec 8, matches the balance page in brief 9.

**Where the texts live:** the backend sends the emails, so these texts belong in its own English and Arabic language files. `npm run check:translations` doesn't cover them. The backend also needs each store's four colors (DESIGN.md, Store colors), which the website calculates today.

**Names:** the database has one name field. The greeting uses the first word. For a name in Arabic script use the full name, because names like "عبد الرحمن" can't be cut.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **One refund email or two.** It asks for a "cancellation/refund" email. One email is sent, when Stripe confirms the refund. A second one at the moment of cancelling would mostly repeat it. See PRD OQ-33.
- **A failed refund.** The delayed text above is sent, so the customer doesn't have to ask.
- **Sender and replies.** No sender address or support inbox is defined, so the emails don't invite replies.
- **Demo accounts.** Their addresses may not be real inboxes. Production sends no emails to them, and Mailpit shows them locally.
- **Why a store cancelled.** The seller isn't asked for a reason, so the email can't give one.

**Suggestions that aren't in the PRD:** "What happens next", "Changed your mind?" and "Want it after all?". Cancelling is P1. If it isn't built when the emails ship, remove "Changed your mind?".

**"5 to 10 business days"** is Stripe's own estimate for card refunds. In test mode no money moves, and the footer says so.
