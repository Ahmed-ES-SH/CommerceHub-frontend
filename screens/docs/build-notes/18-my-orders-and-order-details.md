# Build notes 18: My orders and Order details

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

Both pages need sign in. A visitor goes to sign in first, then comes back to the same page. The platform fee and the seller's share are never sent to these pages.

## My orders

- All orders from all stores, newest first, 20 per page. With more than one page, add "Showing 1 to 20 of 34" under the windows, with "Previous" and "Next" as outlined pills.
- The whole window opens the order. "See order" is the real link, and its name for screen readers is "See order CH-000123 from Copper Kettle".
- **Products line:** up to two product names, then "and 2 more". Names are the ones saved with the order, so they don't change later.
- **Photos:** one or two, from the first products. If a product has no photo, show its line icon in the store's text color on the tint.
- **Waiting for payment:** this order shows "Pay before 3:45 PM" above the button, and the button says "Continue payment". It is the only case where a window has a #ffc531 button. "Go to cart" is then outlined.
- The line in the awning uses the number of orders only, for example "34 orders, newest first.", unless the API also sends the number of stores.
- **Still in your cart:** hidden when the cart is empty. It shows up to three bags, then "and 2 more bags".
- **No orders yet:** hide the windows. One large empty shop window on its #1b1a3a bar, with the title "No orders yet", the text "Buy something from any store and you'll find it here." and the button "Find a store" (#ffc531, opens the store directory).
- **Could not load:** "Your orders didn't load. Try again." Button: "Try again". Never show "No orders yet" after an error.

## Order details by status

| Order, payment, delivery | Text under the track | Last panel |
|---|---|---|
| Waiting for payment, Unpaid | No track. "Your order isn't paid yet. We're holding your items until 3:45 PM." Buttons: "Continue payment" (#ffc531) and "Cancel this order" (outlined) | Hidden |
| Confirmed, Paid, Not started | {store} has your order and hasn't started on it yet. | "Need to cancel?" with "Cancel and refund" |
| Confirmed, Paid, Processing | {store} is getting your order ready. | No button. "{store} has started on this order, so it can't be cancelled." |
| Confirmed, Paid, Shipped | {store} sent your order on {date}. | No button. "This order was sent, so it can't be cancelled." |
| Confirmed, Paid, Delivered | {store} marked your order as delivered on {date}. | Hidden |
| Expired, Unpaid or Failed | No track. "This order ended before it was paid. You weren't charged." Button: "Go to cart" (outlined) | Hidden |
| Expired, Refund in progress | No track. "Your payment arrived after the order ended. The full {amount} is on its way back to you." | Hidden |
| Expired, Refunded | No track. "Your payment arrived after the order ended. We sent the full {amount} back." | Hidden |
| Cancelled, Refund in progress | No track. "This order was cancelled. The full {amount} is on its way back to you." | Hidden |
| Cancelled, Refunded | No track. "This order was cancelled. We sent the full {amount} back." | Hidden |
| Expired or Cancelled, Refund failed | No track. "Your refund of {amount} didn't go through. Our team has been alerted and is working on it. You don't need to do anything." | Hidden |

- "No track" means the #dfe3ff panel stays and shows a large icon with this text instead of the four steps.
- The receipt is headed "What you paid" only when the payment arrived and matched the total, otherwise "Order summary".
- The receipt says "Not paid" instead of the payment date when nothing was paid. After a refund, it adds a line under the total: "Refunded on Dec 9, 2026".
- **With a coupon**, the receipt adds a line under Subtotal: "Discount (KILN10)" −$32.20.
- **Free shipping:** the shipping line says "Free".
- **Store unavailable:** hide "Visit store" and add under the name band: "{store} is unavailable right now. Your order is still valid." for a confirmed order; every other status gets only the first sentence. Cancelling still works while the order is paid and not started.
- **Another person's order, or a wrong number:** the normal Page not found page.
- The page checks the status again when the shopper returns to the tab.

## Dialogs and messages

**Cancel and refund**

- Title: "Cancel order CH-000123?"
- Text: "You get the full $113.04 back, on the card you paid with. This can't be undone."
- With a coupon, add: "The coupon KILN10 counts as used. You can't use it again."
- Buttons: "Cancel and refund" (#b42318 fill, white text), "Keep order"
- While it works: "Cancelling…". Both buttons are disabled.
- Message after it: "Order cancelled. Your refund is on its way." The page then shows "Cancelled, Refund in progress".
- **Too late** (`ORDER_NOT_CANCELLABLE`): "Copper Kettle just started on this order, so it can't be cancelled any more." Then reload the order.
- **Could not cancel:** "Your order wasn't cancelled. Check your connection and try again."

**Cancel this order (not paid yet)**

- Title: "Cancel order {number}?"
- Text: "You haven't paid, so nothing is charged. The items stay in your cart."
- Buttons: "Cancel order" (#b42318 fill, white text), "Keep order"
- After it: "Order cancelled. You weren't charged." The order's status is "Expired", as the system has no other status for it.
- **Already paid** (`ORDER_ALREADY_PAID`): "Your payment already went through, so the order is confirmed. You can still cancel it and get your money back." Then reload the order.

## Timeline

- Show every change to the order, payment and delivery, newest first, with who made it and when
- Names: "You", the store's name, "CommerceHub team" for an admin, "CommerceHub" for the system, "Stripe" for payments. Never show the name of the seller or admin.
- Reasons, in words for the shopper:

| Reason in the database | Text |
|---|---|
| `SESSION_EXPIRED` | The time to pay ran out |
| `ASYNC_PAYMENT_FAILED` | The payment failed |
| `CUSTOMER_ABANDONED` | You cancelled before paying, or changed your cart and checked out again |
| `STORE_SUSPENDED` | The store became unavailable |
| `CUSTOMER_CANCELLED` | You cancelled the order |
| `VENDOR_CANCELLED` | {store} cancelled the order |
| `ADMIN_CANCELLED` | The CommerceHub team cancelled the order |
| `AMOUNT_MISMATCH` | The amount paid didn't match the order |
| `ORDER_NOT_PAYABLE` | The payment arrived after the order ended |

## Mobile

- **My orders:** one window per row. The photo is 96px beside the order number and date, then the total, the three badges with their labels, and "See order" at full width.
- **Order details:** one column: heading and badges, delivery steps from top to bottom, what you bought, what you paid, shipping to, what happened, cancel. The bag in the awning is hidden.
- "Continue payment" stays at the bottom of the screen while the order waits for payment
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout, including the direction of the delivery steps. Order numbers, store names, product names and the address keep their own script. The bags and photos don't mirror. Use Western digits. Write prices like this: 113.04 US$

| English | Arabic |
|---|---|
| My orders, Account settings | طلباتي، إعدادات الحساب |
| 6 orders from 6 stores, newest first. | 6 طلبات من 6 متاجر، الأحدث أولًا. |
| 1 item, 2 items, 3 items | قطعة واحدة، قطعتان، 3 قطع |
| and 2 more | واثنان آخران |
| Order, Payment, Delivery | الطلب، الدفع، التوصيل |
| Waiting for payment, Confirmed, Expired, Cancelled | بانتظار الدفع، مؤكّد، منتهٍ، ملغى |
| Unpaid, Paid, Failed | غير مدفوع، مدفوع، فشل الدفع |
| Refund in progress, Refunded, Refund failed | الاسترداد جارٍ، مُسترد، فشل الاسترداد |
| Not started, Processing, Shipped, Delivered | لم يبدأ، قيد التجهيز، تم الشحن، تم التوصيل |
| See order | اعرض الطلب |
| Continue payment | تابع الدفع |
| Pay before 3:45 PM | ادفع قبل 3:45 م |
| Still in your cart | ما زال في سلتك |
| Each bag is its own order. Pay for one at a time. | كل كيس طلب مستقل. ادفع لكيس واحد في كل مرة. |
| Go to cart | اذهب إلى السلة |
| No orders yet | لا طلبات بعد |
| Buy something from any store and you'll find it here. | اشترِ من أي متجر وستجد طلبك هنا. |
| Find a store | ابحث عن متجر |
| Back to my orders | العودة إلى طلباتي |
| Order CH-000123 | الطلب CH-000123 |
| From {store}, placed on {date} | من {store}، بتاريخ {date} |
| Where your order is | أين وصل طلبك |
| {store} has your order and hasn't started on it yet. | وصل طلبك إلى {store}، ولم يبدأ تجهيزه بعد. |
| {store} is getting your order ready. | يجهّز {store} طلبك الآن. |
| {store} sent your order on {date}. | شحن {store} طلبك في {date}. |
| Visit store | زُر المتجر |
| What you bought | ما اشتريته |
| What you paid | ما دفعته |
| Subtotal, Shipping, Tax (14%), Total | المجموع الفرعي، الشحن، الضريبة (14%)، الإجمالي |
| Discount (KILN10) | الخصم (KILN10) |
| Paid on {date} | دُفع في {date} |
| Refunded on {date} | أُعيد المبلغ في {date} |
| Shipping to | الشحن إلى |
| What happened | ما الذي حدث |
| Order placed, Payment received, Order confirmed | أُرسل الطلب، وصل الدفع، تأكّد الطلب |
| You, CommerceHub team | أنت، فريق CommerceHub |
| Need to cancel? | تريد إلغاء الطلب؟ |
| You can cancel until {store} starts processing the order. You get the full {amount} back. | يمكنك الإلغاء إلى أن يبدأ {store} تجهيز الطلب. ستسترد المبلغ كاملًا: {amount}. |
| Cancel and refund | ألغِ الطلب واسترد المبلغ |
| Keep order | أبقِ الطلب |
| Order cancelled. Your refund is on its way. | أُلغي الطلب. المبلغ في طريقه إليك. |
| This order was sent, so it can't be cancelled. | شُحن هذا الطلب، لذلك لا يمكن إلغاؤه. |
| Your refund of {amount} didn't go through. Our team has been alerted and is working on it. You don't need to do anything. | لم يكتمل استرداد {amount}. وصل تنبيه إلى فريقنا وهو يعمل على حلّه. لا يلزمك فعل أي شيء. |
| The store became unavailable | أصبح المتجر غير متاح |

## Good to know

**Priorities:** both pages are P1, and so is "Cancel and refund". If the pages ship first, hide the last panel until cancelling works. "Continue payment" and cancelling an unpaid order are P0 on the Payment result page, so reuse them here.

**Sample data:** the stores, products and prices come from the demo data. Mona and her orders are invented, with totals that follow the tax and shipping rules. CH-000123 is the same order as in briefs 3 and 7. For CH-000084 this brief uses a small pothos ($22.00) and a snake plant ($32.00), and for CH-000079 a heated mug warmer ($24.00).

**Missing in the API contract:**

- The list of orders has only the number, store name, date, total and statuses. This design also needs the product names, the number of items, one or two photos, and the store's color and typeface.
- An order doesn't keep a photo. Use the product's current first photo. An ordered product can't be deleted, so there is always a product to look up.
- Order details doesn't include the payment link or the time it ends. "Continue payment" needs both.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **Where the money goes.** The dialog says "on the card you paid with", because Stripe sends refunds back to the payment method that was used. It gives no number of days.
- **What the shopper learns about a suspended store.** This design says "unavailable" everywhere and never "suspended", as on the Store unavailable page.

**Not in the PRD:** "Still in your cart" on My orders, the two pills in the awning, and "Visit store" on Order details.
