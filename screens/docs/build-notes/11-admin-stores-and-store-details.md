# Build notes 11: Admin stores and Store details

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

## Stores

**Review queue**

- Shows stores that are waiting for review, oldest sent date first. Sending a store again sets a new sent date, so it goes back behind stores that were sent earlier.
- "First time" or "Sent again after a rejection" comes from the status history: sent again means there is an earlier rejection.
- Three cards at most. With more, a link at the end of the title row says "See all 7" and selects "Waiting for review" in the list below.
- With two cards, they share the row. With one, the shopfront sits beside the text.
- The window shows photos of products the store has already added. Without products, it shows only the store's tint behind the shutter.
- **Nothing to review:** the dark panel has a large check icon. Title: "No stores to review". Text: "New stores appear here as soon as a seller sends one."

**All stores**

- The search looks in the store name, web address and owner name, also in Arabic. It works together with the pills, and both are kept in the page address.
- The order is A to Z. With "Waiting for review" selected, it is oldest sent first, as in the queue.
- "Last change" is the newest entry in the status history: "Approved", "Sent", "Sent again", "Suspended", "Rejected" or "Reactivated", with its date. When the badge says the same word, show only the date.
- The whole row opens the store. The store name is the real link, for keyboards and screen readers.
- 20 stores per page, with "Previous" and "Next"
- **No results:** "No stores match your search." Button: "Clear search"
- **Could not load:** "Stores didn't load. Try again." Button: "Try again". If only one part fails, the other stays. Never show "No stores to review" after an error.

## Store details by status

The owner's name opens Users, searched for that name, unless it is hidden (plan 14).

| Status | Badge | Right panel in the second row | Actions |
|---|---|---|---|
| Waiting for review | Waiting for review | "Is Loom & Ladder ready to open?" | "Approve store", "Reject store" |
| Active | Active | "Copper Kettle is open". "Shoppers can visit and buy." | "Suspend store" (#b42318 outline), and "View store" (outlined) |
| Suspended | Suspended | "Rusty Spoke is suspended". Reason: "Several paid orders were not shipped." "Suspended by Sara Nabil on Dec 9" | "Reactivate store" (#ffc531) |
| Rejected | Rejected | "Corner Kiln was rejected". The reason, who and when. "The seller has to fix it and send it again." | None |

- The shopfront follows the status. Waiting and rejected: the shutter is one quarter down and says "Opening soon". Active: no shutter. Suspended: the shutter is fully down and says "Store unavailable".
- **"What you asked for"** shows the newest rejection reason, only while the store is waiting after a rejection. In every other case this panel is hidden, and "What the store says now" fills the row and is called "Store details".
- The old description is not kept in the database. The page can show only the earlier reason and the current text, not a comparison of the two texts.
- If a colleague wrote the reason, the panel title stays the same. The line under it says who it was.

**Line under the title**

| Case | Text |
|---|---|
| Sent the first time | Sent by Amal Saleh on Dec 10, 2026 at 9:05 AM |
| Sent again | Sent again by Mateo Reyes on Dec 11, 2026 at 4:30 PM |
| Active | Approved on Nov 9, 2026 |
| Active again | Reactivated on {date} |
| Suspended | Suspended on Dec 9, 2026 |
| Rejected | Rejected on Dec 7, 2026 |

**Status history**

- Every change, newest first: "Sent for review", "Sent again", "Approved", "Rejected", "Suspended", "Reactivated", each with a name and time. The first row, "Waiting for your decision", shows only for waiting stores and is not a saved change.
- Reasons are shown as the admin wrote them
- Names: the seller's name, the admin's name, "CommerceHub" for the system, and "A former admin" if that account no longer exists

**Balance and activity**

- Available, Pending and Paid out are the same numbers as on the Payouts page. Copper Kettle: $1,284.60, $533.10, $1,012.25.
- Available has its own line above Pending and Paid out, because the panel is too narrow for three large amounts side by side.
- **Negative available balance** (Byte Bazaar): "−$64.10", with a #b42318 icon and "This store owes this amount. New sales cover it first."
- "See orders" opens Orders with this store selected. "See payouts" opens Payouts with this store selected.
- "Newsletter subscribers" counts people who haven't unsubscribed. The emails are never loaded.
- "Sales start when the store opens." shows only for stores that were never approved

**Wrong address:** the normal "Page not found" page. **Could not load:** "This store didn't load. Try again." Button: "Try again"

## Dialogs

**Approve**

- Title: "Approve Loom & Ladder?"
- Text: "The store opens right away. Shoppers can find it and buy from it."
- Buttons: "Approve store" (#ffc531), "Cancel"
- After it: "Loom & Ladder is open"

**Reject**

- Title: "Reject Loom & Ladder?"
- Text: "The store stays closed. Mateo Reyes can fix it and send it again."
- Field, required: "What needs to change?", with "Mateo sees this text. 1,000 characters at most."
- Empty field: "Write what needs to change, so the seller can fix it."
- Too long: "Use 1,000 characters or fewer."
- Buttons: "Reject store" (#b42318 fill, white text), "Cancel"
- After it: "Loom & Ladder was rejected"

**Suspend**

- Title: "Suspend Copper Kettle?"
- Four lines, each with an icon:
  - "The storefront closes. Shoppers see a page that says the store is unavailable."
  - "Orders that aren't paid yet expire."
  - "Paid orders can still be delivered. You and the customer can still cancel them before processing starts."
  - "The seller can only update delivery. Everything else is read-only."
- Field, required: "Why are you suspending this store?", with "Karim Mansour sees this text."
- Empty field: "Write a reason, so the seller knows why."
- Buttons: "Suspend store" (#b42318 fill, white text), "Cancel"
- After it: "Copper Kettle is suspended"

**Reactivate**

- Title: "Reactivate Rusty Spoke?"
- Text: "The store opens again right away, and the seller can edit and sell as before. Orders that expired stay expired."
- Buttons: "Reactivate store" (#ffc531), "Cancel"
- After it: "Rusty Spoke is open again"

**For all four**

- While saving, the button is disabled and says "Approving…", "Rejecting…", "Suspending…" or "Reactivating…"
- After it, the page stays open and shows the new status, history and actions. The number of waiting stores changes too.
- **Changed by the seller while you were reading:** close the dialog, reload the store and say: "Mateo Reyes changed this store while you were reading it. Read it again, then decide." Only for "Approve" and "Reject".
- **Already changed by someone else:** close the dialog and reload the store. "This store's status changed while you were looking at it. Check it and try again."
- **Not saved:** the dialog stays open and keeps the text. "Nothing was saved. Check your connection and try again."
- **Demo admin:** the buttons and dialogs work up to the last step. Then: "This isn't allowed in the demo. Nothing was changed." (brief 10)

## Mobile

- **Stores:** the queue cards are stacked, one under the other. The search field fills the width, and the status pills become one "Status" button that opens a list. Each store is a block: tile, name and web address, then owner, badge and last change.
- **Store details:** one column: title and badge, what you asked for, shopfront, what the store says now, status history, balance and activity. "Approve store" and "Reject store" stay side by side at the bottom of the screen.
- The three balance boxes are stacked
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout. Store names, descriptions, reasons and people's names keep the script they were written in. Web addresses always read left to right. Use Western digits. Write prices like this: 1,284.60 US$

| English | Arabic |
|---|---|
| Stores | المتاجر |
| Every store on the street, and the ones waiting to open | كل متاجر الشارع، والمتاجر التي تنتظر الافتتاح |
| Waiting for review | بانتظار المراجعة |
| Oldest first | الأقدم أولًا |
| First time | المرة الأولى |
| Sent again after a rejection | أُعيد إرساله بعد الرفض |
| Review store | راجِع المتجر |
| No stores to review | لا توجد متاجر للمراجعة |
| All stores | كل المتاجر |
| Search by store, web address or owner | ابحث باسم المتجر أو عنوان صفحته أو مالكه |
| All, Active, Suspended, Rejected | الكل، نشط، موقوف، مرفوض |
| Store, Owner, Status, Last change | المتجر، المالك، الحالة، آخر تغيير |
| Approved Nov 9 | تمت الموافقة في 9 نوفمبر |
| Back to stores | العودة إلى المتاجر |
| What shoppers will see | ما سيراه المتسوّقون |
| Opening soon | يفتح قريبًا |
| Your decision | قرارك |
| Is Loom & Ladder ready to open? | هل متجر Loom & Ladder جاهز للافتتاح؟ |
| Approve: the store opens right away and can sell. | الموافقة: يُفتح المتجر فورًا ويبدأ البيع. |
| Reject: Mateo sees your reason, fixes it and sends it again. | الرفض: يرى Mateo السبب، ويُصلح المطلوب، ثم يُرسل المتجر من جديد. |
| Approve store | وافِق على المتجر |
| Reject store | ارفض المتجر |
| Suspend store | أوقِف المتجر |
| Reactivate store | أعِد تفعيل المتجر |
| What you asked for | ما طلبتَ تغييره |
| What the store says now | ما يقوله المتجر الآن |
| Store name, Web address, Logo, Owner | اسم المتجر، عنوان الصفحة، الشعار، المالك |
| No logo yet. Shoppers see LO | لا يوجد شعار بعد. يرى المتسوّقون LO |
| Status history | سجل الحالة |
| Waiting for your decision | بانتظار قرارك |
| Sent for review, Sent again, Rejected | أُرسل للمراجعة، أُرسل من جديد، رُفض |
| Balance and activity | الرصيد والنشاط |
| Available, Pending, Paid out | المتاح، المعلّق، المصروف |
| Products, Orders, Newsletter subscribers | المنتجات، الطلبات، مشتركو النشرة |
| Only the number is shown here, never the emails | يظهر العدد فقط هنا، ولا تظهر عناوين البريد أبدًا |
| See orders, See payouts | اعرض الطلبات، اعرض الدفعات المصروفة |
| What needs to change? | ما الذي يجب تغييره؟ |
| Why are you suspending this store? | لماذا توقف هذا المتجر؟ |
| Orders that aren't paid yet expire. | تنتهي صلاحية الطلبات التي لم تُدفع بعد. |
| Store unavailable | المتجر غير متاح |

In Arabic, "Pending" for money and "Waiting for review" for stores are two different words. Don't mix them.

## Good to know

**Sample data:** Loom & Ladder, Little Lantern, Petal and Pumice, Rusty Spoke, Corner Kiln and Bolt & Button are invented, and so are all owners and dates. The other six are the demo stores. Loom & Ladder's 3 products are invented.

**Status name:** SCREENS-BRIEF calls the first status "Pending". These pages say "Waiting for review", as in the seller's banner, because "Pending" is already used for money.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **A suspension needs a reason.** The seller's banner shows it. The API must refuse a suspension without one, as it does for a rejection.
- **A seller can edit while the store waits for review.** The backend makes only suspended stores read-only. So that nobody approves a text they didn't read, the approval sends the time of the last change, and the API refuses it if the store changed since.
- **No email about a suspension.** The PRD plans emails for approval and rejection only. The seller sees the reason in the dashboard.

**Needed from the API:**

- **Photos in the review queue.** The planned store list doesn't return product photos. It needs up to three per waiting store. Until then, show only the tint behind the shutter.
- **"Paid out" on Store details.** The planned balance answer has only the available and pending amounts. The total paid out must be added, or calculated from the payouts.

**Suggestions that aren't in the PRD:** the shopfront preview, the number of products, "What you asked for" beside the current text, the owner's email address, and the numbers in the status pills.
