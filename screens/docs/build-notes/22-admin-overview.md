# Build notes 22: Admin overview

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of this page. No separate designs are needed.

The page uses the admin frame and the demo mode rules from build notes 10. When it is built, the dashboard opens on it instead of on Stores.

## Where the numbers come from

Every number comes from the API. The page never adds up money itself.

| On the page | Meaning |
|---|---|
| Sales volume | The totals of all paid orders, with shipping and tax, minus refunds |
| Commission earned (gross) | 5% of the items after discounts. The commission of refunded orders is taken out. Stripe's processing fees are not taken off |
| Paid out to stores | All recorded payouts |
| Still in store balances | Available plus pending of all stores, including a balance below zero |
| Top stores | The five stores with the highest sales volume |

- Always keep the word "gross" beside the commission. The PRD asks for it.
- Commission, paid out and store balances always add up to the sales volume: $280.70 + $2,517.50 + $4,665.15 = $7,463.35.
- The Payouts page says "$3,232.15 ready to pay out". That number has only the available money of stores above zero, so it isn't repeated here.
- Everything counts from the first order until now. There is no date filter.
- Suspended stores count in the totals. If one is in the top five, show its "Suspended" badge.
- The three-part bar has its labels and amounts as text, so it can be read without seeing it. A part is at least 8px wide, even for a small amount.
- In "Top stores", the bar of first place is full. The others are sized by their sales compared with it.
- The photo in "Top stores" is the first photo of the store's newest featured product, or of its newest product. With no photo, show the store's tint with its initials.

## Links

| Button | Opens |
|---|---|
| Review stores | Stores, at the queue "Waiting for review" |
| A waiting shopfront | That store's details and review |
| Open alerts | Alerts |
| CH-000119 | The order's details |
| Open payouts | Payouts |
| See all stores | Stores, all |
| A top store | That store's details |

## States

- **Stores waiting:** show the three oldest. With more than three, the large number still counts all of them. With one or two, the shopfronts keep their size and start at the beginning of the row.
- **No stores waiting:** the panel keeps its size, with a large check icon. Title: "No stores waiting". Text: "New stores appear here when they are sent for review." Button, outlined: "See all stores"
- **Alerts without a failed refund:** hide the "Most urgent" box and show the number of alerts of each type, as on the Alerts page.
- **No open alerts:** a large check icon, "0" and "Every payment problem has been handled." Button: "See resolved alerts"
- **Nothing sold yet:** "$0.00" in both number panels. Hide "Where the sales went" and "Top stores", and show: "No sales yet. The numbers appear after the first paid order."
- **Fewer than five stores with sales:** show only those, in equal boxes that fill the row.
- **A store balance total below zero:** hide the bar and show the three amounts with their minus sign.
- **Could not load:** each panel loads on its own, so one problem doesn't hide the rest. "The sales numbers didn't load. Try again." Use "Waiting stores", "Alerts" or "Top stores" for the other panels. Button: "Try again". Never show $0.00 while loading or after an error.

## Mobile

- One column: waiting stores, alerts, sales volume, commission, where the sales went, top stores
- The shopfronts become three rows: a small shopfront at the start, the name and the two lines beside it
- The three amounts under the bar stack like a receipt
- Every top store uses the layout of places 4 and 5: photo at the start, text beside it
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout, including the direction of every bar. Store and customer names and order numbers keep their own script. Use Western digits. Write prices like this: 7,463.35 US$

| English | Arabic |
|---|---|
| Overview | نظرة عامة |
| What needs you today, and how the street is selling | ما يحتاج إليك اليوم، وكيف تسير المبيعات في الشارع |
| Stores waiting for review | متاجر بانتظار المراجعة |
| Oldest first | الأقدم أولًا |
| Sent Dec 10, Sent again Dec 11 | أُرسل في 10 ديسمبر، أُعيد إرساله في 11 ديسمبر |
| Review stores | راجع المتاجر |
| Open alerts (title) | التنبيهات المفتوحة |
| Open alerts (button) | افتح التنبيهات |
| Most urgent | الأكثر إلحاحًا |
| Adam Reed is still owed $87.96 for order CH-000119. | ما زال لـ Adam Reed مبلغ 87.96 US$ لم يصله عن الطلب CH-000119. |
| Sales volume | حجم المبيعات |
| What customers paid, with shipping and tax, minus refunds. | ما دفعه العملاء، شاملًا الشحن والضريبة، بعد طرح المبالغ المستردة. |
| Since the first stores opened in November 2026 | منذ افتتاح أول المتاجر في نوفمبر 2026 |
| Commission earned (gross) | العمولة المكتسبة (الإجمالية) |
| Our 5%, without refunded orders. Stripe's fees are not taken off yet. | نسبتنا 5%، من دون الطلبات المستردة، وقبل خصم رسوم Stripe. |
| Where the sales went | أين ذهبت المبيعات |
| Commission, Before Stripe's fees | العمولة، قبل رسوم Stripe |
| Paid out to stores, 7 payouts | ما صُرف للمتاجر، 7 دفعات |
| Still in store balances | ما زال في أرصدة المتاجر |
| Available and pending together | المتاح والمعلّق معًا |
| Open payouts | افتح الدفعات المصروفة |
| Top stores | المتاجر الأكثر مبيعًا |
| By sales volume | حسب حجم المبيعات |
| See all stores | اعرض كل المتاجر |
| No stores waiting | لا متاجر بالانتظار |
| No sales yet. The numbers appear after the first paid order. | لا مبيعات بعد. تظهر الأرقام بعد أول طلب مدفوع. |

Waiting stores describe themselves in one language. On the real page, the first line under a shopfront is the store's own description, cut after one line, so it isn't translated.

## Good to know

**Sample data:** the amounts are the totals of the seven stores with sales in brief 13. Places 6 and 7 are Paper & Pine ($265.90) and Rusty Spoke ($131.75). Customers and amounts are invented.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **Sales volume** is the total of all paid orders, with shipping and tax, without cancelled ones. An order stops counting when it is cancelled, also if its refund failed. Then it always matches the store balances.
- **The page shows all time.** The PRD asks for no date filter.

**Needed from the API:**

- The total paid out and the total of all store balances. The planned stats answer has only the sales volume, the number of orders, the commission and the top stores.
- The commission and a photo for each top store

**Suggestions that aren't in the PRD:** "Where the sales went", the commission under each top store and the "Most urgent" box. The PRD asks for sales volume, commission and top stores. The shortcuts come from SCREENS-BRIEF.md.
