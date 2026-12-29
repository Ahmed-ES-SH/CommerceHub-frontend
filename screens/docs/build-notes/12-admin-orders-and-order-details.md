# Build notes 12: Admin orders and Order details

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

## Orders list

- Newest first, 10 orders per page. The whole row opens the order. The order number is the real link, for keyboards and screen readers.
- The four filters work together, and their values are kept in the page address so the list can be shared or reloaded.
  - Store: All, then every store that was approved at least once, A to Z. The list can be searched by typing.
  - Order status: All, Waiting for payment, Confirmed, Expired, Cancelled
  - Payment: All, Unpaid, Paid, Failed, Refund in progress, Refunded, Refund failed
  - Delivery: All, Not started, Processing, Shipped, Delivered
- The number at the end of the filter row counts the orders that match. With filters it says "34 of 123 orders".
- **"Refund failed" panel:** shows the order of the **oldest** open "Refund failed" alert, the same one as "Most urgent" on the Alerts page. With more than one, add the link "See all 3" to the Alerts page. With none, hide the panel, and "All orders" fills the row.
- **"All orders" panel:** the numbers never change with the filters. The tiles are the stores with the newest orders, seven at most. A tile sets the "Store" filter, and the selected tile has a thick #1b1a3a ring. Pressing it again shows all stores.
- **Store opened from Store details or Payouts:** the "Store" filter is already set
- **No orders yet:** hide the two top panels and the filters. Title: "No orders yet". Text: "Orders appear here as soon as a shopper buys from any store."
- **No results:** "No orders match these filters." Button: "Clear filters"
- **Could not load:** "Orders didn't load. Try again." Button: "Try again"

## Order details by status

"Alert panel" is the dark panel under the title. It shows only when the order has an open alert.

| Order, payment | Alert panel | "Where the money is now" | Cancel row |
|---|---|---|---|
| Waiting for payment, Unpaid | Hidden | "Nothing yet. The customer hasn't paid." | Hidden |
| Confirmed, Paid, delivery Not started | Hidden | Share and fee. "On hold until Dec 19", or "Available since Dec 11" | Shown |
| Confirmed, Paid, delivery Processing, Shipped or Delivered | Hidden | Same | Hidden. "Processing has started, so this order can't be cancelled." |
| Expired, Unpaid | Hidden | "No money was received." | Hidden |
| Expired, Failed | Hidden | "The payment failed. No money was received." | Hidden |
| Expired, Refund in progress or Refunded | Late payment | "Being returned to Rami Aziz" or "Returned to Rami Aziz", $58.32. Share and fee are $0.00, because the order was never confirmed. | Hidden |
| Expired, Refund failed | Refund failed | "Still owed to the customer", the full amount. Share and fee are $0.00. | Hidden |
| Cancelled, Refund in progress | Hidden, or Wrong amount | "Being returned to {customer}", the amount paid. Share and fee are $0.00 from the moment of cancelling. | Hidden |
| Cancelled, Refunded | Hidden, or Wrong amount | "Returned to {customer}", the amount paid. Share and fee are $0.00. | Hidden |
| Cancelled, Refund failed | Refund failed | As in the design | Hidden |

- **Wrong amount** (CH-000118): the order was never confirmed, so share and fee are always $0.00. The receipt shows the order total $82.26 and, in #b42318 with an icon, "Julia Stone paid $72.26".
- **Delivery** is only a badge and entries in the timeline. The admin never changes it.
- The customer's name opens Users, searched for that name, unless it is hidden (plan 14).
- With a coupon, the receipt adds a line under Subtotal: "Discount (KILN10)" −$32.20. The fee is 5% of the subtotal after the discount.
- The "Store" panel shows the store's status badge. "Open store" opens Store details. The order keeps its items, names and prices even if the store changes them later.
- **Several items:** one row per product with a 120px photo. "Back in stock since" shows only for a cancelled order that had been paid and confirmed.

## Alert panel

| Alert | Large text | Text | What to do |
|---|---|---|---|
| Refund failed | $87.96, Adam Reed is still owed this money | The reason and time of the failed refund | The three steps from the design |
| Late payment received | $58.32, sent back to Rami Aziz | "It arrived 4 minutes after the order expired." | "Check that the refund arrived in Stripe, then mark the alert as resolved." |
| Wrong amount paid | $72.26, sent back to Julia Stone | "The order total was $82.26." | Same |
| Payment message failed | Payment message failed | "A message from Stripe couldn't be processed after several tries." | "Compare this order with the payment in Stripe, then mark the alert as resolved." |

- For the late payment and the wrong amount, say "being sent back" while the payment status is Refund in progress.
- When the payment status is Refund failed, say "The automatic refund to {customer} failed", and the step is to compare the order with the payment in Stripe.
- Only an open "Refund failed" alert says that the customer is still owed the money. Once it is resolved, the admin may have paid by hand, which CommerceHub can't see: the alert says "The refund of $87.96 to Adam Reed failed", and "Where the money is now" says "The refund to Adam Reed failed", with no "returned so far".
- When the automatic refund was stopped (Refund in progress, and a "Refund failed" alert was resolved), an open alert has the steps "Find this payment in Stripe.", "The automatic refund was stopped and isn't confirmed. If Stripe shows no refund and nobody has paid {customer} another way, send them the {amount}." and "Come back and mark the alert as resolved." The resolved "Refund failed" panel repeats the middle sentence, so the reminder to pay stays on the page.
- These two titles say only what arrived, because the refund can still be on its way, stopped or failed. The resolve dialog and the Alerts page use them too.
- With two open alerts, "Refund failed" comes first and the other one is under it.
- "Mark as resolved" opens the same dialog as on the Alerts page (brief 10). After it, the dark panel is replaced by a white one: "Alert resolved by Sara Nabil on Dec 12", with the note. The payment badge still says "Refund failed".

**Why a refund failed**

| Stripe's reason | Text |
|---|---|
| `declined` | The bank declined the refund. |
| `expired_or_canceled_card` | The customer's card has expired or was cancelled. |
| `lost_or_stolen_card` | The customer's card was reported lost or stolen. |
| `insufficient_funds` | CommerceHub's Stripe balance was too low for too long. |
| `charge_for_pending_refund_disputed` | The customer disputed the payment with their bank. Answer the dispute in Stripe instead of sending the money again. |
| `merchant_request` | The refund was stopped in Stripe. |
| `unknown`, or none | Stripe didn't say why. |

## Cancel and refund (P1)

Shown only when the payment is Paid and the delivery is Not started. It also works when the store is suspended.

Last row of the page: "Cancel this order?" with "Mona Hassan gets the full $113.04 back. The items return to Copper Kettle's stock." At the end, a pill with a #b42318 outline: "Cancel and refund".

Dialog:

- Title: "Cancel order CH-000123?"
- Text: "Mona Hassan gets the full $113.04 back. Copper Kettle loses its $108.74 share of this order. The items return to its stock. This can't be undone."
- With a coupon, add: "The customer can't use the coupon KILN10 again."
- Buttons: "Cancel and refund" (#b42318 fill, white text), "Keep order"
- While saving: "Cancelling…"
- After it: "Order CH-000123 was cancelled. The refund is on its way." The badges change to Cancelled and Refund in progress.

**The order changed in the meantime:** "This order can't be cancelled anymore. Its status changed while you were looking at it." Then reload the order.

**Demo admin:** "This isn't allowed in the demo. Nothing was changed." (brief 10)

## Timeline

- Newest first. Changes that happened together are one event. For example, a payment changes the order to Confirmed and the payment to Paid at the same moment.
- Each event has three parts: what happened with who and when, which statuses changed, and why.
- Names: the customer's name, the store's name for the seller, the admin's name, "CommerceHub" for the system, "Stripe" for payments
- If the cause is a message from Stripe, the text starts with "Message from Stripe:". If not, it ends with "No message from Stripe." The admin never sees Stripe's own names or numbers for messages.

**Messages from Stripe in plain words**

| Message type | Event title | Why |
|---|---|---|
| `checkout.session.completed`, accepted | Payment received | {customer} paid {amount}. It matches the order total. |
| `checkout.session.completed`, order already expired | Late payment received | {customer} paid {amount} after the order expired. It is sent back automatically. |
| `checkout.session.completed`, other amount | Wrong amount received | {customer} paid {paid}, but the order total is {total}. It is sent back automatically. |
| `checkout.session.async_payment_succeeded` | As above | As above |
| `checkout.session.async_payment_failed` | Payment failed | The payment didn't go through. |
| `checkout.session.expired` | Order expired | The time to pay ran out. |
| `charge.refunded`, `refund.updated` succeeded | Refund arrived | {amount} went back to {customer}. |
| `refund.failed`, `refund.updated` failed | Refund failed | The refund of {amount} didn't go through. {reason} |

**Changes without a message from Stripe**

| Reason in the database | Event title | Why |
|---|---|---|
| None, new order | Order placed | The customer went to the payment page. |
| `CUSTOMER_ABANDONED` | Order expired | The customer didn't finish paying, or started a new order. |
| `STORE_SUSPENDED` | Order expired | The store was suspended before the customer paid. |
| `CUSTOMER_CANCELLED` | Order cancelled | Cancelled by the customer before processing started. |
| `VENDOR_CANCELLED` | Order cancelled | Cancelled by the seller before processing started. |
| `ADMIN_CANCELLED` | Order cancelled | Cancelled by the CommerceHub team before processing started. |
| None, delivery | Processing started, Shipped, Delivered | Updated by the seller. |

## Other states

- **Could not load:** "This order didn't load. Try again." Button: "Try again"
- **Wrong number:** the normal "Page not found" page
- **Loading:** grey shapes in the size of the panels. The title with the order number shows at once.

## Mobile

- **Orders:** the "Refund failed" panel first, then the store tiles in one row that scrolls inside its own panel, then one "Filters" button. Orders are a list instead of a table: photo, number, date and total, then the store tile and name, the customer, and the three badges with a small label each.
- **Details:** one column: title and badges, alert panel, items, customer, store, what the customer paid, where the money is, what happened, cancel. In the timeline, the three parts of an event are stacked.
- The page itself never scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout, including the split bar. Order numbers, SKU, product names, store names, customer names, emails and addresses keep their own script. Use Western digits. Write prices like this: 87.96 US$. Statuses use the words from briefs 4 and 7.

| English | Arabic |
|---|---|
| Orders | الطلبات |
| Every order from every store | كل الطلبات من كل المتاجر |
| Refund failed | فشل الاسترداد |
| {customer} is still owed this money | لم يصل هذا المبلغ إلى {customer} بعد |
| Open order | افتح الطلب |
| All orders | كل الطلبات |
| from 7 stores | من 7 متاجر |
| Pick a store to see only its orders | اختر متجرًا لعرض طلباته فقط |
| Store, Customer, Total | المتجر، العميل، الإجمالي |
| Order status, Payment, Delivery | حالة الطلب، الدفع، التوصيل |
| 34 of 123 orders | 34 من 123 طلبًا |
| No orders match these filters. | لا توجد طلبات تطابق هذه الفلاتر. |
| Clear filters | امسح الفلاتر |
| Back to orders | العودة إلى الطلبات |
| Placed by Adam Reed on Dec 10, 2026 at 11:22 AM | أرسله Adam Reed في 10 ديسمبر 2026، الساعة 11:22 ص |
| The bank declined the refund | رفض البنك عملية الاسترداد |
| What to do | ما المطلوب منك |
| Find this payment in Stripe. | ابحث عن هذه الدفعة في Stripe. |
| Send the $87.96 again, or pay Adam another way. | أعِد إرسال 87.96 US$، أو ادفع المبلغ إلى Adam بطريقة أخرى. |
| Come back and mark the alert as resolved. | عُد إلى هنا وحدّد التنبيه كمحلول. |
| Mark as resolved, See all alerts | حدّده كمحلول، اعرض كل التنبيهات |
| Items, Customer, Store | القطع، العميل، المتجر |
| Back in stock since Dec 11 | عاد إلى المخزون في 11 ديسمبر |
| Open store | افتح صفحة المتجر |
| Customer paid | ما دفعه العميل |
| Where the money is now | أين المبلغ الآن |
| Northwind Knits' share | حصة Northwind Knits |
| CommerceHub holds it for Adam Reed | يحتفظ به CommerceHub لصالح Adam Reed |
| taken back on Dec 11, given back on Dec 11 | استُردت في 11 ديسمبر، أُعيدت في 11 ديسمبر |
| On hold until Dec 19 (other orders) | معلّق حتى 19 ديسمبر |
| Platform fee | عمولة المنصة |
| Returned to Adam so far | ما أُعيد إلى Adam حتى الآن |
| What happened, What changed, Why | ما الذي حدث، ما الذي تغيّر، السبب |
| from Paid to Refund in progress | من «مدفوع» إلى «الاسترداد جارٍ» |
| Message from Stripe | رسالة من Stripe |
| No message from Stripe. | لا توجد رسالة من Stripe. |
| Order placed, Payment received, Order cancelled | أُرسل الطلب، وصل الدفع، أُلغي الطلب |
| Cancel and refund, Keep order | ألغِ الطلب وأعِد المبلغ، أبقِ الطلب |

## Good to know

**Priorities:** "Cancel and refund" is P1. Hide that row in the first release if cancellation isn't built yet. A refund can still fail in the first release, because late payments and wrong amounts are refunded automatically.

**Sample data:** customers, addresses, orders and times are invented. The products, prices and SKU come from the demo stores. CH-000118 is a travel charger at $44.00 and a braided cable at $15.00. CH-000115 is a copper watering can at $28.00 and a small pothos at $22.00. All totals follow the tax and shipping rules.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **The seller's share is taken back when the order is cancelled,** not when the refund succeeds. A failed refund doesn't change it, so a cancelled sale is never paid out. The PRD asks for exactly one `refund_debit` per cancelled order. See PRD OQ-21.
- **"Refund failed" stays the final status,** as in the PRD and the database, also after the customer got the money another way. The note on the alert is the record.

**Needed from the API:** the planned answer for one order doesn't list its alerts or the reason a refund failed. Both are needed for the alert panel. The list needs the first product photo and the number of items.

**Suggestions that aren't in the PRD:** the "Refund failed" and "All orders" panels, the store tiles as a quick filter, the steps under "What to do", marking the alert as resolved from the order page, "Where the money is now", and the customer's email address. The admin needs the email to reach a customer who is still owed money.
