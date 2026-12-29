# Build notes 10: Admin dashboard frame and Alerts

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

## Admin frame

- Only platform admins can open these pages. Anyone else who is signed in gets the normal "Page not found" page, and a visitor goes to sign in.
- The number beside "Alerts" counts open alerts. Hide it at 0, and show "99+" above 99. Screen readers hear "Alerts, 5 open".
- "Overview" and "Featured products" are P1. Hide them in the first release if they aren't built, and open the dashboard on Stores.

## Demo mode

- The strip appears only for the demo admin. It stays visible while the page scrolls and can't be closed.
- Every button looks and works as usual, up to the last step. Dialogs open and fields can be filled in.
- When the API answers `DEMO_READ_ONLY`, close the dialog, change nothing on the page and show a message: "This isn't allowed in the demo. Nothing was changed."
- For a real admin, the strip is not there.

### Real people in the demo

Anyone can sign in with the demo accounts, so the API hides the details of everyone who registered themselves. People from the sample data stay visible.

| Who is looking | What is hidden |
|---|---|
| Demo admin | Names, emails and addresses in Users, Stores, Orders and Alerts |
| Demo seller | Customers' names, emails and addresses in Orders, and emails in Subscribers and its CSV file |

- A hidden name is "O••• K•••", and a hidden email is "o•••@•••". Of an address, only the city and country are shown.
- The API must do this. Hiding it only on the page still sends the data to the browser.
- Sample people are users with `is_demo` and no `demo_role`. A subscriber is judged by the address alone, with or without an account: only an `@example.com` one is visible. The rules are in the backend's `data-model.md`, "Hidden personal data for demo viewers".
- An order placed with one of the three demo logins also shows only the city and country, because a visitor may have typed a real address.
- Real admins and real sellers see everything, as designed.

## Alert types

| Type in the database | Title | Text |
|---|---|---|
| `refund_failed` | Refund failed | {customer} is still owed {amount}. |
| `auto_refund_order_not_payable` | Late payment refunded | {amount} arrived {time} after the order expired. It was sent back. |
| `auto_refund_amount_mismatch` | Wrong amount refunded | The customer paid {paid} for an order of {total}. It was sent back. |
| `webhook_processing_failed` | Payment message failed | A message from Stripe couldn't be processed after several tries. |

- The database stores one short English message per alert. Build these texts from the type and its values instead, so they can be translated. If a value is missing, show only the title.
- While an automatic refund is still on its way, say "It is being sent back" instead of "It was sent back".
- "Payment message failed" can have an order. If it does, show the store, the order and "Open order".
- **"Most urgent"** shows the **oldest** open "Refund failed" alert. With none, the panel is hidden and "Open alerts" fills the row, with its four rows as columns.
- The list itself is always newest first, with 20 alerts per page.

## Resolving an alert

Dialog:

- Title: "Mark this alert as resolved?"
- Text: "Refund failed, CH-000119, Northwind Knits."
- For "Refund failed", add: "This only closes the alert. It doesn't send any money. Make sure Adam Reed got the $87.96 first."
- Field: "Note (optional)", with "Other admins can read this."
- Buttons: "Mark as resolved", "Cancel"

After it: the alert moves to Resolved, the numbers go down by one, and a message says "Alert resolved". An alert can't be opened again.

**Already resolved by someone else:** "Sara Nabil already resolved this alert." Then reload the list.

## Resolved view

The same list with the "Resolved" pill selected, newest resolved first. Each row shows the note, who resolved it and when, instead of the "Resolve" button. Without a note: "No note". If that admin's account no longer exists: "A former admin". The "Resolved lately" panel is hidden in this view.

## Other states

- **No open alerts:** one solid #1b1a3a panel with a large check icon. Title: "Nothing needs your attention". Text: "Every payment problem has been handled." "Resolved lately" stays below it.
- **Nothing resolved yet:** hide "Resolved lately". The Resolved view says "No resolved alerts yet."
- **Could not load:** "Alerts didn't load. Try again." Button: "Try again". Never show "Nothing needs your attention" after an error.

## Mobile

- The side navigation opens from a menu button, as in the vendor dashboard. The number of open alerts also shows on that button.
- The demo strip can take two lines
- One column: most urgent, open alerts, list, resolved lately. Each alert is a block: icon and title, text, store and order, date, then its two buttons side by side.
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout. Store names, customer names and order numbers keep their own script. Use Western digits. Write prices like this: 87.96 US$

| English | Arabic |
|---|---|
| Admin | الإدارة |
| View site | اعرض الموقع |
| Demo mode: you can explore all actions but not execute them. | وضع تجريبي: يمكنك استكشاف كل الإجراءات من دون تنفيذها. |
| This isn't allowed in the demo. Nothing was changed. | هذا الإجراء غير متاح في النسخة التجريبية. لم يتغيّر شيء. |
| Navigation | نظرة عامة، المتاجر، الطلبات، التنبيهات، الدفعات المصروفة، الفئات، المنتجات المميّزة، المستخدمون |
| Alerts | التنبيهات |
| Payments that need a person to look at them | مدفوعات تحتاج إلى من يراجعها |
| Most urgent | الأكثر إلحاحًا |
| {customer} is still owed {amount}. | ما زال لـ {customer} مبلغ {amount} لم يصله. |
| Open alerts | التنبيهات المفتوحة |
| Refund failed | فشل الاسترداد |
| Late payment refunded | دفعة متأخرة أُعيدت |
| Wrong amount refunded | مبلغ غير مطابق أُعيد |
| Payment message failed | تعذّرت معالجة رسالة دفع |
| A message from Stripe couldn't be processed after several tries. | تعذّرت معالجة رسالة من Stripe بعد عدة محاولات. |
| No order linked | لا يوجد طلب مرتبط |
| Open 5, Resolved 12 | مفتوحة 5، محلولة 12 |
| Newest first | الأحدث أولًا |
| Open order | افتح الطلب |
| Resolve, Mark as resolved | حُلّ، حدّده كمحلول |
| Resolved lately | حُلّت مؤخرًا |
| Note (optional) | ملاحظة (اختياري) |
| Nothing needs your attention | لا شيء يحتاج إلى انتباهك |

## Good to know

**Sample data:** the stores and products come from the demo stores. Customers, orders and alerts are invented. The order totals follow the tax and shipping rules.

**Not described in the PRD, so decided here** (see [DECISIONS.md](../DECISIONS.md)):

- **What the admin does about a failed refund.** The PRD only lets them resolve the alert. Sending the money again happens in Stripe, outside CommerceHub, so there is no "Retry refund" button. After that, the order still says "Refund failed". The seller's share was already taken back when the order was cancelled.
- **Alerts page layout.** "Most urgent" and "Resolved lately" are suggestions. The PRD asks only for a list, newest first.
