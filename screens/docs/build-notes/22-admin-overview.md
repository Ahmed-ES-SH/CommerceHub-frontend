# Build notes 22: Admin overview

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of this page. No separate designs are needed.

The page uses the admin frame and the demo mode rules from build notes 10, and the dashboard opens on it.

Connected to the API (plan 14, built, not merged yet). The page has no `?mock=` states.

## Where the numbers come from

Every number comes from the API. The page never adds up money itself.

| On the page | Meaning |
|---|---|
| Sales volume | The totals of all confirmed orders, with shipping and tax. A cancelled order doesn't count |
| Commission earned (gross) | 5% of the items after discounts, of the same orders. Stripe's processing fees are not taken off |
| Orders | Every order, whatever its status |
| Open stores | Approved stores that are not suspended, sandbox stores too |
| Paid out to stores | All recorded payouts |
| Still in store balances | Available plus pending of all stores, including a balance below zero |
| Top stores | The five stores with the highest sales volume |

- Always keep the word "gross" beside the commission. The PRD asks for it.
- Commission, paid out and store balances always add up to the sales volume: $280.70 + $2,517.50 + $4,665.15 = $7,463.35.
- The Payouts page says "$3,232.15 ready to pay out". That number has only the available money of stores above zero, so it isn't repeated here.
- Everything counts from the first order until now, and the strip says "All time". There is no date filter.
- Suspended stores count in the totals. If one is in the top five, show its "Suspended" badge.
- The four numbers stand in one strip. "Orders" opens Orders, and "Open stores" opens Stores filtered to the open ones.
- The three-part bar has its labels and amounts as text, so it can be read without seeing it. A part is at least 8px wide, even for a small amount.
- In "Top stores", the bar of first place is full. The others are sized by their sales compared with it.
- The picture in "Top stores" is the store's logo, or an icon without one. It is not a product photo.

## Links

| Button | Opens |
|---|---|
| Review stores | Stores, at the queue "Waiting for review" |
| A waiting shopfront | That store's details and review |
| Open alerts | Alerts |
| See resolved alerts | Alerts, resolved |
| Orders, the number | Orders |
| Open stores, the number | Stores, open |
| A store's name under an alert | That store's details |
| CH-000119 | The order's details |
| Open payouts | Payouts |
| See all stores | Stores, all |
| A top store | That store's details |

## States

- **Stores waiting:** show the three oldest. With more than three, the large number still counts all of them. With one or two, the shopfronts keep their size and start at the beginning of the row.
- **No stores waiting:** the panel keeps its size, with a large check icon. Title: "No stores waiting". Text: "New stores appear here when they are sent for review." Button, outlined: "See all stores"
- **Alerts:** the number of open alerts and three of them: the most urgent first, then as the Alerts page lists them. Each has its sentence (build notes 10), store, order and date.
- **No open alerts:** "0", a check icon and "Every payment problem has been handled." Button: "See resolved alerts"
- **Nothing sold yet** (no sales and no payouts): one panel instead of the strip and "Where the sales went": "No sales yet" and "The numbers appear after the first confirmed order."
- **No store to rank:** "Top stores" says "No store has sales to rank yet."
- **Fewer than five stores with sales:** show only those, in equal boxes that fill the row.
- **A store balance total below zero:** hide the bar and show the three amounts with their minus sign.
- **Could not load:** each panel loads on its own, so one problem doesn't hide the rest. "The sales numbers didn't load. Try again." Use "Waiting stores", "Alerts" or "Top stores" for the other panels. Button: "Try again". Never show $0.00 while loading or after an error.

## Mobile

- One column: waiting stores, alerts, sales volume, commission, where the sales went, top stores
- The shopfronts become three rows: a small shopfront at the start, the name and the two lines beside it
- The three amounts under the bar stack like a receipt
- Every top store uses the layout of places 4 and 5: picture at the start, text beside it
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
| What customers paid for confirmed orders, with shipping and tax. | ما دفعه العملاء في الطلبات المؤكدة، شاملًا الشحن والضريبة. |
| All time | منذ البداية |
| Commission earned (gross) | العمولة المكتسبة (الإجمالية) |
| Our 5% of the items in confirmed orders, after discounts. Stripe's fees are not taken off yet. | نسبتنا 5% من قيمة المنتجات بعد الخصم في الطلبات المؤكدة، وقبل خصم رسوم Stripe. |
| Orders, Open stores | الطلبات، المتاجر المفتوحة |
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
| No sales yet | لا مبيعات بعد |
| The numbers appear after the first confirmed order. | تظهر الأرقام بعد أول طلب مؤكد. |
| No store has sales to rank yet. | لا توجد بعد مبيعات لترتيب المتاجر. |

Waiting stores describe themselves in one language. On the real page, the text under a shopfront's name is the store's own description, cut after two lines, so it isn't translated.

## Good to know

**Sample data:** the amounts are the totals of the seven stores with sales in brief 13. Places 6 and 7 are Paper & Pine ($265.90) and Rusty Spoke ($131.75). Customers and amounts are invented.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **Sales volume** is the total of all paid orders, with shipping and tax, without cancelled ones. An order stops counting when it is cancelled, also if its refund failed. Then it always matches the store balances.
- **The page shows all time.** The PRD asks for no date filter.

**Sent by the API:** the totals, the total paid out, the total of all store balances and the top stores with their commission (`GET /api/admin/stats`). It sends no product photo.

**Suggestions that aren't in the PRD:** "Where the sales went", the commission under each top store and the "Most urgent" box. The PRD asks for sales volume, commission and top stores. The shortcuts come from SCREENS-BRIEF.md.
