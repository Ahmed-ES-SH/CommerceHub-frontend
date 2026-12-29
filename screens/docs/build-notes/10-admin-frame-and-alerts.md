# Build notes 10: Admin dashboard frame and Alerts

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

Connected to the API (plan 14, built, not merged yet). The pages have no `?mock=` states.

## Admin frame

- Only platform admins can open these pages. Anyone else who is signed in gets the normal "Page not found" page, and a visitor goes to sign in.
- The number beside "Alerts" counts open alerts. Hide it at 0 or when it can't be read, and show "99+" above 99. Screen readers hear "Alerts, 5 open".
- The number is read again with the frame: on a full load, and after a change on the page. It never holds up the frame.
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

| Type in the database | Title | Text of an open alert |
|---|---|---|
| `refund_failed` | Refund failed | By where the refund stands, below |
| `auto_refund_order_not_payable` | Late payment received | {amount} arrived {time} after the order expired. Then the refund sentence |
| `auto_refund_amount_mismatch` | Wrong amount paid | The customer paid {paid} for an order of {total}. Then the refund sentence |
| `webhook_processing_failed` | Payment message failed | A message from Stripe couldn't be processed after several tries. |

- The database stores one short English message per alert. Build these texts from the type and its values instead, so they can be translated.
- The titles claim nothing about the refund. The order page uses the same ones.

## What a sentence says about the money

One rule for every page that shows an alert (`refundCase.ts`): the order's payment status, and whether the automatic refund was stopped. Then whether the alert is still open.

| The refund | Payment status | "Refund failed", open | "Refund failed", resolved | End of a late or wrong payment |
|---|---|---|---|---|
| Failed | Refund failed | {customer} is still owed {amount}. | The refund of {amount} to {customer} failed. | The automatic refund failed. |
| Still being asked for | Refund in progress | The request keeps failing and CommerceHub still asks Stripe, so don't pay by hand yet | The automatic refund was stopped and isn't confirmed | It is being sent back. |
| Stopped | Refund in progress, stopped | The automatic refund was stopped and isn't confirmed. Check Stripe. | The same, without "Check Stripe" | As on the left, open or resolved |
| Made since | Refunded | The money has since been refunded. Nothing is owed. | The same | It was sent back. |
| Anything else | | Only the title | Only the title | It hasn't been sent back yet. |

- **Only an open "Refund failed" alert says that the customer is still owed.** After resolving, an admin may have paid by hand, which CommerceHub can't see.
- If an amount or a name that the sentence needs is missing, show only the title. A late payment without its time says only that it arrived after the order expired.

## The list

- The address holds `state`, `type`, `store` (the store's web address) and `page`, with 20 alerts per page.
- **Open** alerts that need action come first, then the others, each newest first: "Needs action first, then newest". **Resolved** ones come newest resolved first.
- **Needs action:** a failed refund, a failed payment message, or an automatic refund that wasn't sent back and isn't on its way, or that was stopped. Each open row says "Needs action" or "For your information".
- A row's sentence is never cut to one line, because its end can say not to pay yet.
- **Filters:** "Alert type", with the number of each type, and "Store", with "Clear filters". Without a match: "No alerts match these filters."
- **"Most urgent"** shows the **oldest** open "Refund failed" alert, above the open list, which leaves it out. With a filter, or without such an alert, the panel is hidden.
- An alert can have no order and no store. It says "No order linked", without a store or a customer.

## Resolving an alert

Dialog:

- Title: "Mark this alert as resolved?"
- Text: "Refund failed, CH-000119, Northwind Knits." Without a store: "Payment message failed. No order linked."
- For "Refund failed", a second text by where the refund stands:

| The refund | Text |
|---|---|
| Failed | "This only closes the alert. It doesn't send any money. Make sure Adam Reed got the $87.96 first." |
| Still being asked for | "Resolving stops the automatic refund and sends no money. Then check Stripe once more. If there is still no refund, you still have to pay Adam Reed the $87.96." |
| Stopped | "This only closes the alert. It doesn't send any money. The automatic refund was stopped and isn't confirmed. Check Stripe: if there is no refund and nobody has paid Adam Reed another way, send them the $87.96." |
| Made since | "This only closes the alert. The money has since been refunded to Adam Reed, so nothing is owed." |
| Anything else | No second text |

- Field: "Note (optional)", with "Other admins can read this."
- Buttons: "Mark as resolved", "Cancel"

After it: the dialog stays busy until the page was read again. The alert moves to Resolved, the numbers and the menu's number follow, a message says "Alert resolved", and the focus goes to the list's heading, also when the list is now empty. An alert can't be opened again.

**Already resolved by someone else:** "Another admin already resolved this alert." Then the list is read again.

## Resolved view

The same list with the "Resolved" pill selected, newest resolved first. Each row shows the note, who resolved it and when, instead of the "Resolve" button. Without a note: "No note". For the demo admin, a note says "Note hidden in the demo". If that admin's account no longer exists: "a former admin". "Most urgent" and "Resolved lately" are hidden in this view.

## Other states

- **No open alerts:** one solid #1b1a3a panel with a large check icon. Title: "Nothing needs your attention". Text: "Every payment problem has been handled." "Resolved lately" (the newest 3) stays below the list.
- **Nothing resolved yet:** hide "Resolved lately". The Resolved view says "No resolved alerts yet."
- **Could not load:** "Alerts didn't load" and "Try again in a moment." Button: "Try again". Never show "Nothing needs your attention" after an error.

## Mobile

- The side navigation opens from a menu button, as in the vendor dashboard. The number of open alerts also shows on that button.
- The demo strip can take two lines
- One column: most urgent, list, resolved lately. Each alert is a block: icon and title, text, store and order, date, then its two buttons side by side.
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
| Late payment received | وصلت دفعة متأخرة |
| Wrong amount paid | دُفع مبلغ غير مطابق |
| Payment message failed | تعذّرت معالجة رسالة دفع |
| A message from Stripe couldn't be processed after several tries. | تعذّرت معالجة رسالة من Stripe بعد عدة محاولات. |
| No order linked | لا يوجد طلب مرتبط |
| Open 5, Resolved 12 | مفتوحة 5، محلولة 12 |
| Needs action first, then newest | ما يحتاج إجراءً أولًا، ثم الأحدث |
| Newest resolved first | الأحدث حلًّا أولًا |
| Needs action, For your information | يحتاج إجراءً، للمعلومات |
| Note hidden in the demo | الملاحظة مخفية في النسخة التجريبية |
| Open order | افتح الطلب |
| Resolve, Mark as resolved | حُلّ، حدّده كمحلول |
| Resolved lately | حُلّت مؤخرًا |
| Note (optional) | ملاحظة (اختياري) |
| Nothing needs your attention | لا شيء يحتاج إلى انتباهك |

## Good to know

**Sample data:** the stores and products come from the demo stores. Customers, orders and alerts are invented. The order totals follow the tax and shipping rules.

**Not described in the PRD, so decided here** (see [DECISIONS.md](../DECISIONS.md)):

- **What the admin does about a failed refund.** The PRD only lets them resolve the alert. Sending the money again happens in Stripe, outside CommerceHub, so there is no "Retry refund" button. After that, the order still says "Refund failed". The seller's share was already taken back when the order was cancelled.
- **Alerts page layout.** "Most urgent" and "Resolved lately" are suggestions. The PRD asks only for a list, newest first. Plan 14 puts the open alerts that need action first (D3).
