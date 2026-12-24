# Build notes 7: Vendor orders and Order details

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

## Orders list

- The three filters work together, and their values are kept in the page address so the list can be shared or reloaded.
  - Order status: All, Waiting for payment, Confirmed, Expired, Cancelled
  - Payment: All, Unpaid, Paid, Failed, Refund in progress, Refunded, Refund failed
  - Delivery: All, Not started, Processing, Shipped, Delivered
- The numbers under "Confirmed orders" count confirmed orders only. An expired or cancelled order also has the delivery status "Not started", but there is nothing to pack.
- "Next to prepare" shows the **oldest** order that is Confirmed, Paid and Not started. When there is none: "Nothing to prepare. New paid orders appear here."
- **No orders yet:** hide the two top panels and the filters. Title: "No orders yet". Text: "Orders appear here as soon as someone buys from you."
- **No results:** "No orders match these filters." Button: "Clear filters"
- **Could not load:** "Orders didn't load. Try again." Button: "Try again"

## Order details by status

| Order, payment, delivery | Delivery panel | "You earn" panel | Cancel row |
|---|---|---|---|
| Waiting for payment, Unpaid | No button. "Wait for the payment before you pack this order." | "Nothing yet. Your share is added when the order is paid." | Hidden |
| Confirmed, Paid, Not started | "Start processing" | Share, and the date it becomes available | Shown |
| Confirmed, Paid, Processing | "Mark as shipped" | Same | Hidden. "Processing has started, so this order can't be cancelled." |
| Confirmed, Paid, Shipped | "Mark as delivered" | Same | Hidden |
| Confirmed, Paid, Delivered | No button. "Delivered on Dec 8." | Same, or "Available since Dec 11." | Hidden |
| Expired, Unpaid or Failed | No button. "This order ended without a payment. Don't send it." | "Nothing was added to your balance." | Hidden |
| Expired, then Refund in progress or Refunded | No button. "The payment arrived too late, so the customer gets it back. Don't send this order." | "Nothing was added to your balance." | Hidden |
| Cancelled, Refund in progress | No button. "This order was cancelled. Don't send it." | The share with a line through it: "Taken back, because the order was cancelled." | Hidden |
| Cancelled, Refunded | No button. "This order was cancelled. Don't send it." | Same | Hidden |
| Cancelled, Refund failed | Same as above | Same, and "The customer's refund didn't go through yet. The CommerceHub team is working on it. You don't need to do anything." | Hidden |

With a coupon, the receipt adds a line under Subtotal: "Discount (KILN10)" −$32.20. The fee is 5% of the subtotal after the discount.

The receipt is headed "Customer paid" only when the payment arrived and matched the total. Otherwise (never paid, failed, or another amount was paid) it is headed "Order total".

## Dialogs and messages

**Moving delivery forward** asks first, because it can't be undone:

- "Start processing CH-000123?" Text: "After this, the order can't be cancelled." Buttons: "Start processing", "Not yet"
- "Mark CH-000123 as shipped?" Text: "You can't change it back." Buttons: "Mark as shipped", "Not yet"
- "Mark CH-000123 as delivered?" Text: "You can't change it back." Buttons: "Mark as delivered", "Not yet"

**Cancel and refund (P1):**

- Title: "Cancel order CH-000123?"
- Text: "Mona Hassan gets the full $113.04 back, and your $108.74 share is taken out of your balance. The items return to your stock. This can't be undone."
- Buttons: "Cancel and refund" (#b42318 fill, white text), "Keep order"

**Changed by someone else:** "This order changed while you were looking at it. Check it and try again." Then reload the order.

**Copied:** "Address copied"

**Store suspended:** the delivery steps still work. "Cancel and refund" is hidden, with: "You can't cancel orders while your store is suspended. The customer or CommerceHub still can."

**Order from another store, or a wrong number:** the normal "Page not found" page.

## Timeline

- Show every change to the order, payment and delivery, newest first, with who made it and when
- Names: the customer's name, "You" for the vendor, "CommerceHub team" for an admin, "CommerceHub" for the system, "Stripe" for payments
- Reasons, in plain words:

| Reason in the database | Text |
|---|---|
| `SESSION_EXPIRED` | The time to pay ran out |
| `ASYNC_PAYMENT_FAILED` | The payment failed |
| `CUSTOMER_ABANDONED` | The customer didn't finish paying |
| `STORE_SUSPENDED` | The store was suspended |
| `CUSTOMER_CANCELLED` | Cancelled by the customer |
| `VENDOR_CANCELLED` | Cancelled by you |
| `ADMIN_CANCELLED` | Cancelled by the CommerceHub team |
| `AMOUNT_MISMATCH` | The amount paid didn't match the order |
| `ORDER_NOT_PAYABLE` | The payment arrived after the order ended |

## Mobile

- **Orders:** "Next to prepare" first, then the four numbers two by two, then one "Filters" button. Orders are a list instead of a table: photo, number, date and total, then the customer, then the three badges with a small label each.
- **Details:** one column: badges, delivery steps from top to bottom, items, address, what the customer paid, what you earn, timeline, cancel. The next-step button stays at the bottom of the screen.
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout, including the direction of the delivery steps. Order numbers, SKU, product names, customer names and addresses keep their own script. Use Western digits. Write prices like this: 113.04 US$

| English | Arabic |
|---|---|
| Orders | الطلبات |
| Next to prepare | الطلب التالي للتجهيز |
| Open order | افتح الطلب |
| Confirmed orders | الطلبات المؤكّدة |
| Order status, Payment, Delivery | حالة الطلب، الدفع، التوصيل |
| All | الكل |
| Order, Customer, Items, Total | الطلب، العميل، القطع، الإجمالي |
| Waiting for payment, Confirmed, Expired, Cancelled | بانتظار الدفع، مؤكّد، منتهٍ، ملغى |
| Unpaid, Paid, Refunded | غير مدفوع، مدفوع، مُسترد |
| Not started, Processing, Shipped, Delivered | لم يبدأ، قيد التجهيز، تم الشحن، تم التوصيل |
| Showing 1 to 10 of 34 | المعروض 1 إلى 10 من 34 |
| Previous, Next | السابق، التالي |
| Back to orders | العودة إلى الطلبات |
| Start processing | ابدأ التجهيز |
| Mark as shipped, Mark as delivered | حدّده كمشحون، حدّده كمُسلَّم |
| Delivery only moves forward. Once you start processing, the order can't be cancelled. | لا يمكن الرجوع إلى مرحلة سابقة في التوصيل. بعد بدء التجهيز لا يمكن إلغاء الطلب. |
| Items to pack | القطع المطلوب تجهيزها |
| Ship to | الشحن إلى |
| Copy address | انسخ العنوان |
| Customer paid | ما دفعه العميل |
| Subtotal, Shipping, Tax (14%), Total | المجموع الفرعي، الشحن، الضريبة (14%)، الإجمالي |
| You earn | ما تكسبه |
| Platform fee | عمولة المنصة |
| Your share | حصتك |
| On hold for 7 days. Available on Dec 19. | معلّق لمدة 7 أيام. يصبح متاحًا في 19 ديسمبر. |
| What happened | ما الذي حدث |
| Order placed, Payment received, Order confirmed | أُرسل الطلب، وصل الدفع، تأكّد الطلب |
| Can't send this order? | لا يمكنك إرسال هذا الطلب؟ |
| Cancel and refund | ألغِ الطلب وأعِد المبلغ |

## Good to know

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **The seller's share is taken back when the order is cancelled,** also when the customer's refund fails later.

- **A suspended seller can't cancel orders.** The PRD allows only delivery updates (US-STORE-04). The customer and the admin still can.

**Priorities:** "Cancel and refund" is P1. Hide that row in the first release if cancellation isn't built yet, and remove the sentence about cancelling from the Delivery panel.

**Sample data:** the first five orders are the ones from the Overview in brief 4. The other five are invented, with totals that follow the tax and shipping rules.

**Suggestions that aren't in the PRD:** the "Next to prepare" panel, the "Copy address" button and the question before each delivery step.
