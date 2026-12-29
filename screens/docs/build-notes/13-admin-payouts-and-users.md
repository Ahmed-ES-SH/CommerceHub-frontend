# Build notes 13: Admin payouts and Users

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

Both pages use the admin frame and the demo mode rules from build notes 10.

## Payouts: where the numbers come from

Every number comes from the API. The page never adds up money itself.

| On the page | Meaning |
|---|---|
| Available | Entries whose 7-day hold has ended, minus payouts. Can be below zero |
| Pending | Entries still on hold |
| Paid out | All payouts recorded for the store |
| Ready to pay out | The available balances above zero, added together. Byte Bazaar's −$64.10 is left out, because one store's debt can't be taken from another store's money |
| Still on hold | The pending balances of all stores |

- "Store balances" lists every store that has had at least one sale, highest available balance first. A suspended store stays in the list, with its badge.
- "Recorded payouts" is newest first, 20 per page. Its "Store" filter keeps its value in the page address, so a store's page can link to its own payouts.
- A store's name opens its details page.
- Dates use the admin's time zone.
- The page has no `?mock=` states.
- If the admin's account no longer exists, "Recorded by" says "A former admin".

## Recording a payout

1. The page opens with no store chosen. The fields are empty, and the receipt box says: "Choose a store to see how much you can pay it."
2. "Record payout" in a table row chooses that store and moves to the form. The focus goes to "Amount", which stays empty.
3. "Left after it" changes while the admin types.
4. The button opens a dialog, because a recorded payout can't be changed or deleted.

Dialog:

- Title: "Record a payout of $1,000.00?"
- Text: "Copper Kettle's available balance goes down to $284.60. This doesn't send any money, and a recorded payout can't be changed or deleted."
- For a suspended store, add: "Rusty Spoke is suspended. Make sure nothing about its orders is still open before you pay it."
- Buttons: "Record payout", "Go back"

After it: empty the form and read the page again, with the new balances and the payout at the top of the list. The dialog stays busy until then. Message: "Payout recorded".

The payout carries the store's paid out total as the admin saw it when choosing the store (`paid_out_cents_seen`), so one payment isn't recorded twice: after a lost answer, in a second tab or by a second admin, the API saves nothing and answers `PAYOUTS_CHANGED`.

## Form errors

Next to the field, and the typed values stay.

| Problem | Text |
|---|---|
| No store | Choose a store. |
| No amount, zero or less | Enter an amount above $0.00. |
| More than two decimals | Use at most two decimals, for example 250.50. |
| More than the available balance | Copper Kettle has $1,284.60 available. Enter that amount or less. |
| The balance changed meanwhile (`INSUFFICIENT_BALANCE`) | The balance changed while you were filling this in. Copper Kettle now has $284.60 available. |
| Reference longer than 100 characters | Use at most 100 characters. |
| Note longer than 2,000 characters | Use at most 2,000 characters. |
| A payout was recorded meanwhile (`PAYOUTS_CHANGED`) | A payout of $1,000.00 to Copper Kettle was recorded after you opened this form. Record another one only if you paid the store again. |
| No usable answer, so it may be saved | We couldn't confirm the payout. Check what Copper Kettle was paid under Store balances. |
| Not saved | The payout wasn't recorded. Try again. |

The browser checks the amount first, but the API decides.

## Stores that can't be paid

| Balance | In the table | If the store is chosen in the form |
|---|---|---|
| $0.00 | Nothing to pay out | "Paper & Pine has nothing available yet. $97.30 is still on hold." The amount field and the button are disabled |
| Below zero | Owes $64.10, can't be paid | "Byte Bazaar was paid for orders that were refunded later. Its next sales pay back the $64.10." The amount field and the button are disabled |

## Payouts: other states

- **No sales yet:** one panel instead of everything below the strip. Title: "Nothing to pay out yet". Text: "Stores appear here after their first sale."
- **No payouts yet:** "No payouts recorded yet."
- **No payouts for the chosen store:** "No payouts recorded for Rusty Spoke." Button: "Show all stores"
- **Nothing available anywhere:** "$0.00" and "No store has money available right now."
- **Could not load:** "Payouts didn't load. Try again." Button: "Try again". Never show $0.00 while loading or after an error.
- **Demo:** the form and the dialog work until the last step. Then the message from build notes 10 appears and nothing changes. In "Recorded payouts", the reference and the note of every payout say "Hidden in the demo": the free text can hold a bank reference or a name.

## Users

Connected to the API (plan 14, built, not merged yet). The page has no `?mock=` states.

- The list is read-only, newest first, with 20 people per page, as on the other admin lists. The name and "Joined" columns sort.
- The search looks in names and emails. The search, the role, the sort and the page stay in the page address.
- **Roles:** the pills "All", "Only shoppers", "Store owners" and "Admins", each with its number. A shopper here has no store and isn't an admin, and an admin can own a store.
- **Badges:** everyone is a Shopper. A person who owns a store is also a Seller, whatever the store's status is. Platform admins have a third badge: "Admin" with a key icon.
- The store's name opens its details page. A person has no page of their own.
- The avatar shows the person's initials, not a photo.
- **No results for a search:** "No one matches “lena”." Text: "Check the spelling, or search for a part of the email." Button: "Clear search"
- **No results for a search within a role:** "No one with this role matches “lena”." Text: "People with other roles do." Button: "Search all roles"
- **A role nobody has:** "No users have this role." Text: "Try another role, or show everyone." Button: "Show everyone"
- There is no "No users yet" state: the admin who looks is one.
- **Could not load:** "Users didn’t load." and "Try again." Button: "Try again"

## Mobile

- **Payouts:** one column: the strip, the form with its receipt, ready to pay out, balances, recorded payouts. "Record payout" is the last thing in the receipt, not fixed to the screen. Each store becomes a block: tile and name, the three amounts with labels (Available on its own line above the other two), then its button or reason. Each payout becomes two lines: store and amount, then date and reference, with the note below.
- **Users:** the search and the role pills, then the list. Each person is a block: initials, name, email, badges, store, orders and joined date. Long emails break onto a second line.
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout. Names, emails and references keep their own script, and emails and references always read left to right. Use Western digits, and keep the minus sign in front of the number. Write prices like this: 1,284.60 US$

| English | Arabic |
|---|---|
| Payouts | الدفعات المصروفة |
| Money you paid to stores outside CommerceHub | مبالغ دفعتها للمتاجر خارج CommerceHub |
| This page doesn't send money. | هذه الصفحة لا ترسل أي أموال. |
| Pay the store first, for example by bank transfer. Then record the payment here. | ادفع للمتجر أولًا، بتحويل بنكي مثلًا، ثم سجّل الدفعة هنا. |
| Record a payout | تسجيل دفعة |
| Store, Amount | المتجر، المبلغ |
| Up to $1,284.60 | حتى 1,284.60 US$ |
| Reference (optional) | المرجع (اختياري) |
| Note for the store (optional) | ملاحظة للمتجر (اختياري) |
| Available now | المتاح الآن |
| This payout | هذه الدفعة |
| Left after it | المتبقي بعدها |
| Record payout | سجّل الدفعة |
| Ready to pay out | جاهز للصرف |
| 5 stores have money available | لدى 5 متاجر رصيد متاح |
| Still on hold | ما زال معلّقًا |
| Paid out so far | ما صُرف حتى الآن |
| Store balances | أرصدة المتاجر |
| Available, Pending, Paid out, Last payout | المتاح، المعلّق، المصروف، آخر دفعة |
| In the form above | مختار في النموذج أعلاه |
| Nothing to pay out | لا يوجد ما يُصرف |
| Owes $64.10, can't be paid | عليه 64.10 US$، لا يمكن الصرف له |
| Suspended | موقوف |
| None yet | لا دفعات بعد |
| Recorded payouts | الدفعات المسجّلة |
| All stores | كل المتاجر |
| Date, Note, Recorded by | التاريخ، ملاحظة، سجّلها |
| No note | بلا ملاحظة |
| Record a payout of $1,000.00? | تسجيل دفعة بمبلغ 1,000.00 US$؟ |
| Go back | رجوع |
| Payout recorded | سُجّلت الدفعة |
| Users | المستخدمون |
| Everyone with a CommerceHub account | كل من لديه حساب في CommerceHub |
| Search by name or email | ابحث بالاسم أو البريد الإلكتروني |
| Search | ابحث |
| All, Only shoppers, Store owners, Admins | الكل، المتسوّقون فقط، أصحاب المتاجر، المشرفون |
| Name, Email, Roles, Orders, Joined | الاسم، البريد الإلكتروني، الأدوار، الطلبات، تاريخ الانضمام |
| Shopper, Seller, Admin | متسوّق، بائع، مشرف |
| Search all roles | ابحث في كل الأدوار |

## Good to know

**Sample data:** stores, balances, payouts and references match the other briefs. The $1,000.00 payout is only an example in the form, so it isn't in the list yet. The payout notes and the joined dates are invented.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **A suspended store can be paid.** The PRD blocks a payout only when the available balance is zero or below (US-STORE-07). The money was already earned.
- **The same reference can be used twice.** One bank transfer can cover more than one record.
- **The seller can read the note** (the demo admin can't, nor the reference). The API already sends it to them, so the field says "Note for the store". Small text under it: "Karim Mansour can read this."
- **The demo admin never sees real people's details.** See "Real people in the demo" in build notes 10. On this page, a hidden person shows as "O••• K•••" and "o•••@•••", and one line under the title says: "Real people's names and emails are hidden in the demo." (Arabic: «أسماء الأشخاص الحقيقيين وبريدهم مخفية في النسخة التجريبية.») The search finds only sample people.

**Users isn't in the PRD.** It comes from the project spec, which gives admins read access to all users. See question 4 in SCREENS-BRIEF.md.

**Sent by the API:** the balances of all stores in one request, with the total ready to pay out, on hold and paid out (`GET /api/admin/store-balances`), and the users with their joined date, number of orders, store and the number per role (`GET /api/admin/users`).

**Suggestions that aren't in the PRD:** the receipt beside the form, "Ready to pay out", the "Paid out" and "Last payout" columns and the question before recording.
