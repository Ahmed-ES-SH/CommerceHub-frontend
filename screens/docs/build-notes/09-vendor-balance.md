# Build notes 9: Vendor balance

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of this page. No separate designs are needed.

## Where the numbers come from

Every number comes from the API. The page never adds up money itself.

| On the page | Meaning |
|---|---|
| Available | Entries whose hold has ended, minus payouts |
| Pending | Entries still on hold |
| Your balance | Available plus pending. Also: sales, minus refunds, minus payouts |
| Amount of a sale | Order total minus the platform fee |
| Amount of a refund | The whole sale amount taken back |
| Amount of a payout | What the CommerceHub team recorded |

- The pending bar groups entries by the day they become available. Skip days that add up to zero, such as a sale refunded during its hold. Show the next three days and put the rest in "Later". The bar's parts have the date and amount as text, so it can be read without seeing it.
- When a day's total is negative, show the dates as a list without the bar.
- The four filters keep their value in the page address.
- An order number opens the order. A payout has no page of its own.
- "Paid out to you" lists the newest 4 payouts. The history has 10 entries per page.
- The page has no `?mock=` states.
- **Payout note:** when the admin wrote one, show it under the reference, in the "Paid out to you" panel and in the history. It is written for the seller.
- Dates and times use the vendor's time zone. Only the days of the pending bar are UTC days, so near midnight one can differ by a day from the date in the history.

## Refunds

The refund entry is written when the order is cancelled, also if sending the money back fails later. So "refunded" in this table means cancelled after payment.

| When the order is refunded | What changes |
|---|---|
| During the 7-day hold | Pending goes down. The refund says "Taken from pending", also after the hold ends |
| After the hold | Available goes down at once. The refund says "Taken from available" |
| After the sale was already paid out | Available can go below zero, see below |

## Negative balance

The "Available" panel changes to white with a 2px #b42318 outline:

- Title: "You owe CommerceHub"
- Number: "$73.48" in #b42318, with "Available: −$73.48" under it
- Text: "These orders were refunded after you were paid for them. Your next sales pay this off. You don't need to send money."
- A list of the refunds that caused it: "Refund, CH-000087, Dec 10, −$93.48". These are the newest refunds taken from the available balance, until they cover the debt. Older ones were already paid off by later sales, and refunds taken from pending are never listed.
- "How it adds up" shows the negative result with a minus sign

The Overview from brief 4 shows the same: "You owe $73.48", with a link to this page.

## Other states

- **New store** (only when the history is empty, so not after a sale that was refunded): Available $0.00 and Pending $0.00. Hide the bar, "How it adds up", "Paid out to you" and the table. Show "How one sale becomes your share" with the example below and the title "No sales yet". Text: "When someone buys from you, your share appears here. It stays on hold for 7 days, then it is ready to be paid out."
- **Example sale for a new store:** Order total $113.04, Platform fee −$4.30, Your share $108.74, marked "Example". It is fixed in the frontend, not sent by the API
- **Nothing on hold:** Pending $0.00, "Nothing is on hold right now.", without the bar
- **No payouts yet:** "No payouts yet. The CommerceHub team records them here."
- **No entries for a filter:** "No refunds yet." or "No payouts yet."
- **Could not load:** "Your balance didn't load. Try again." Button: "Try again". Never show $0.00 while loading or after an error.
- **Store waiting for review:** the same as a new store
- **Store suspended:** the page works as usual, because it is read-only

## Mobile

- One column: Available, Pending, how it adds up, one sale, payouts, history
- Available and Pending are two halves of one strip. When an amount doesn't fit half the width, they sit one above the other, so no amount is ever cut
- The four numbers in "How it adds up" become four lines, like a receipt
- History is a list instead of a table: photo or icon, type and order number, and the amount at the end. The date and hold are on the second line. Tapping a sale shows its order total and fee.
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout, including the direction of the pending bar. Order numbers and references always read left to right. Use Western digits, and keep the sign in front of the number. Write prices like this: 108.74 US$

| English | Arabic |
|---|---|
| Balance | الرصيد |
| What Copper Kettle has earned, and what is on its way | ما كسبه Copper Kettle وما هو في الطريق |
| Available | المتاح |
| Ready to be paid out to you. | جاهز لصرفه لك. |
| Pending | المعلّق |
| Each sale stays on hold for 7 days. | تبقى كل عملية بيع معلّقة لمدة 7 أيام. |
| How it adds up | كيف يُحسب رصيدك |
| Customers paid | ما دفعه العملاء |
| 28 orders, without refunded ones | 28 طلبًا، من دون الطلبات المستردة |
| Platform fee | عمولة المنصة |
| 5% of items after discounts | 5% من قيمة القطع بعد الخصم |
| Already paid out | ما صُرف لك |
| Your balance | رصيدك |
| Available plus pending | المتاح زائد المعلّق |
| How one sale becomes your share | كيف تُحسب حصتك من عملية بيع |
| Order total | إجمالي الطلب |
| Tax and shipping aren't counted. | لا تُحسب الضريبة ولا الشحن. |
| Your share | حصتك |
| Paid out to you | المبالغ المصروفة لك |
| Reference | المرجع |
| The CommerceHub team pays you outside this site and records it here. | يدفع لك فريق CommerceHub خارج هذا الموقع ويسجّل الدفعة هنا. |
| Balance history | سجل الرصيد |
| All, Sales, Refunds, Payouts | الكل، المبيعات، المبالغ المستردة، الدفعات المصروفة |
| Date, Entry, Amount | التاريخ، العملية، المبلغ |
| Sale, Refund, Payout | بيع، استرداد، صرف |
| On hold until Dec 19 | معلّق حتى 19 ديسمبر |
| Since Dec 11 | متاح منذ 11 ديسمبر |
| Paid out | تم الصرف |
| You owe CommerceHub | عليك مبلغ لـ CommerceHub |

## Good to know

**Sample data:** the numbers match the Overview (brief 4) and the orders (brief 7). The 30 sales are the 28 confirmed orders and the 2 cancelled ones, which were paid first and then refunded. The payouts, their references and the total fee are invented so that everything adds up. CH-000087 exists only in the negative balance example.

**Sent by the API:** the order total and fee for each sale, the total customers paid, the total fee and the total paid out (`GET /api/vendor/balance` and `/ledger`).

**Suggestions that aren't in the PRD:** the bar with the next dates, "How it adds up" and the four filters.
