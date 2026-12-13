# Build notes 20: Coupons and Add or edit coupon

For the developer, **not for Stitch**. This is the content for the rules, states, mobile layout and Arabic text of these pages. No separate designs are needed.

## Coupon status

The status is worked out, not stored. Use the first line that fits:

| Status | When | Buttons in the list |
|---|---|---|
| Off | The switch is off | Edit, Turn on |
| Expired | The end date has passed | Edit, Turn off |
| Limit reached | Used as often as the limit allows | Edit, Turn off |
| Scheduled | The start date is still to come | Edit, Turn off |
| Active | Everything else | Edit, Turn off |

- **Delete** is added in every status while the number of uses is 0. A used coupon can only be turned off.
- An expired coupon works again after Karim moves its end date, and a full one after he raises its limit.
- "Limit reached" can go back to "Active" by itself: when an order with the coupon ends without a payment, the use is given back.

## Coupons list

- Newest first, 10 per page. With more than 10, add the footer "Showing 1 to 10 of 14" with "Previous" and "Next", as on Orders.
- "Last used" shows the newest order with any coupon that did not end as Expired. The order number opens the order.
- "Used" counts orders that hold the coupon: waiting for payment, confirmed and cancelled after payment. Expired orders don't count.
- "What shoppers see at checkout" uses the coupon and order from "Last used". Before the first use, show it with the example cart described under "The example cart".
- Texts for missing settings: "No minimum", "no limit", "Any time" (no dates), "From Dec 1" (only a start), "Until Dec 31" (only an end). Show the year only when it isn't this year.
- **Coupons but none used yet:** "Last used" becomes "Share your code": a ticket with the newest active code, "Nobody has used a coupon yet. Put this code where shoppers see it, such as your landing page.", and an outlined pill "Copy code". Message: "KILN10 copied". If no coupon is active, hide the panel and give the other one the full width.
- **No coupons yet:** hide the panels above the table. Title: "No coupons yet". Text: "Give shoppers a code with a fixed amount or a percentage off." Button: "Add coupon". "How coupons work" stays.
- **Could not load:** "Your coupons didn't load. Try again." Button: "Try again"

**Turn off and turn on** work at once, without a dialog, because they are easy to undo. Messages: "KILN10 is off. Shoppers can't use it." and "KILN10 is on. Shoppers can use it now." For a scheduled coupon: "NEWYEAR15 is on. Shoppers can use it from Jan 1, 2027." Orders that already use the coupon keep their discount. If it fails, the old status comes back with: "KILN10 wasn't changed. Try again."

**Turning on a coupon that still can't be used:** "OPENING15 is on, but it has expired. Change its end date to use it again." or "SECONDS5 is on, but it has reached its limit. Raise the limit to use it again."

**Delete** asks first:

- Title: "Delete NEWYEAR15?"
- Text: "Nobody has used this coupon. It is deleted for good, and this can't be undone."
- Buttons: "Delete coupon" (#b42318 fill, white text), "Keep coupon"
- **Deleted:** the row disappears, with the message "NEWYEAR15 deleted". The code can be used for a new coupon.
- **Used meanwhile:** the API turns the coupon off instead of deleting it. Reload the row, which is now Off and has no "Delete", and show: "An order already used NEWYEAR15, so it can't be deleted. We turned it off instead."
- **An order used it and then expired:** the number of uses is 0 again and "Delete" is offered, but the order still refers to the coupon, so the database doesn't allow deleting it. The API should turn it off here too, with the same message.
- **Already deleted in another window:** the row disappears, with "This coupon was already deleted."
- **Failed:** "NEWYEAR15 wasn't deleted. Try again."

## The form

**Editing:** the code and type are locked and shown as a ticket, for every coupon, used or not. Read by a screen reader: "Code KILN10, type Percentage. The code and type can't be changed." To use another code or type, Karim turns this coupon off and adds a new one. There is no "Delete" on this page. It is only in the list.

**Adding** uses the same page with these differences:

- Title "Add coupon", no badge and no "Used" line, empty fields, and the switch on
- In place of the locked ticket: the field "Code", with the small text "Letters, numbers, - and _. Always in capitals.", and "Type", two large choice cards side by side with an icon, "Percentage" (selected at first, #1b1a3a fill, white text) and "Fixed amount". Under them: "You can't change the code or type later."
- Changing the type empties the value, and the field's label changes to "Percentage" or "Amount"
- The button says "Add coupon" instead of "Save changes", and "Discard" becomes "Cancel"
- The bar says "Shoppers can use it as soon as you add it", "Shoppers can use it from Jan 1, 2027" or "This coupon starts turned off"

| Field | Rule | Message |
|---|---|---|
| Code (only when adding) | Required, 3 to 40 characters: A to Z, 0 to 9, - and _. Small letters become capitals while typing, and spaces are removed | Use 3 to 40 letters, numbers, - or _. |
| Code (only when adding) | Different from the store's other coupons | You already have a coupon with the code KILN10. Choose another code. |
| Percentage | 0.01 to 100, up to two decimals | Enter a percentage from 0.01 to 100. |
| Amount | More than $0.00, up to two decimals | Enter an amount above $0.00. |
| Minimum subtotal | Empty, or $0.00 and more | Enter an amount, or leave it empty. |
| Start and end date | The end is after the start | Choose an end date after the start date. |
| Usage limit | Empty, or a whole number from 1 | Enter a whole number from 1, or leave it empty. |
| Usage limit (only when editing) | Not lower than the uses so far | This coupon was already used 4 times. Enter 4 or more. |

- The start date counts from the beginning of that day. The end date includes the whole day.
- **Under the value, when the discount can cover the whole cart:** "On carts up to $20.00, the items are free. The customer still pays $15.00 for shipping." Show it for a fixed amount when the minimum subtotal is empty or not higher than the amount. For 100%, the text is "The items are free. The customer still pays $15.00 for shipping." It is a hint, not an error.
- **Too many errors on one page:** move focus to the first field with an error

## What can be changed after a coupon was used

The percentage or amount, minimum subtotal, dates, limit and switch can be changed, before and after the first use. The code and type never can. Orders keep the code and the discount they were placed with, so old orders never change.

- **Lower limit:** not below the number of uses
- **Orders waiting for payment:** they keep their discount, also when the coupon is turned off or expires meanwhile

## The example cart

- It changes while Karim types. Wait until the value is valid, and keep the last correct example until then.
- **Which cart:** for a used coupon, the items and prices of the newest order with it. Otherwise the store's newest active product, with the smallest quantity from 1 to 10 that reaches the minimum subtotal. Title line: "An example cart from your store".
- **No active products, or the minimum isn't reached with 10 pieces:** replace the panel's content with "Add a product to see what this coupon does." or "Your example cart doesn't reach the minimum subtotal of $5,000.00."
- The newest order may be below a minimum that was raised later. Then show: "This cart has $322.00 in items. The coupon now needs $400.00 or more, so it wouldn't work here."

Money rules, in cents and rounded once per order (spec 8.2):

| Line | With KILN10 | Without |
|---|---|---|
| Subtotal: 4 × $72.00 + 1 × $34.00 | $322.00 | $322.00 |
| Discount: 10%, never more than the subtotal | −$32.20 | $0.00 |
| Items after the discount | $289.80 | $322.00 |
| Shipping: $15.00, free from $300.00 after the discount | $15.00 | Free |
| Tax: 14% of the items after the discount | $40.57 | $45.08 |
| Customer pays | $345.37 | $367.08 |
| Platform fee: 5% of the items after the discount | $14.49 | $16.10 |
| Your share | $330.88 | $350.98 |

- The minimum subtotal is checked before the discount. Free shipping is checked after it.
- The strip about shipping has three texts:

| Case | Text |
|---|---|
| Free without the coupon, charged with it | The discount takes the items from $322.00 to $289.80. Free shipping starts at $300.00, so the customer pays $15.00 for shipping. |
| Charged in both | Shipping stays $15.00. Free shipping starts at $300.00 after the discount. |
| Free in both | Shipping stays free, because the items are still $300.00 or more after the discount. |

- **When the discount costs less than the shipping it brings back,** the customer pays more with the coupon. Example: $5.00 off a $302.00 cart makes the total $353.58 instead of $344.28. Then the fact says "Customer pays $9.30 more". Show the real result, also when it looks bad.

## Saving and other states

- **Nothing changed:** the last bar says "All changes saved", without buttons
- **Saving:** "Saving…", with all fields locked. **Saved:** back to the list with the message "KILN10 saved" or "KILN10 added"
- **Not saved:** "Your coupon wasn't saved. Try again." The fields keep their values.
- **Leaving with changes:** title "Leave without saving?", text "Your changes to KILN10 will be lost.", buttons "Leave", "Keep editing"
- **Used while editing:** when the server refuses a limit that is now too low, show the limit message with the new number
- **Deleted in another window while editing:** "This coupon was deleted. Go back to your coupons." Button: "Back to coupons"
- **Coupon from another store, or a wrong address:** the normal "Page not found" page
- **Store waiting for review:** coupons can be added. Under the title: "Shoppers can use your coupons once your store is approved."
- **Store suspended:** read-only. "Add coupon", "Turn on", "Turn off", "Delete" and the last bar are hidden, and "Edit" becomes "View".

The messages that shoppers see at checkout are in build notes 3.

## Mobile

- **Coupons:** "Last used" first, then the five numbers in one scroll-free row of small boxes that wraps, then the coupons as a list: the ticket and the discount, the status badge, then minimum, dates and uses with a small label each, then "Edit" and "Turn off" side by side, with "Delete" at full width under them when it is offered. "How coupons work" follows. The checkout preview is hidden. "Add coupon" is full width under the title.
- **Form:** one column: discount, rules, example, good to know. The two receipts become one table with two columns of amounts, "Without" and "With". "Save changes" stays at the bottom.
- Amount and limit fields open the number keyboard. Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout. Coupon codes always read left to right and keep their capitals. Use Western digits, and keep the minus sign in front of the number. Write prices like this: 345.37 US$. Write percentages like this: 10%

| English | Arabic |
|---|---|
| Coupons | قسائم الخصم |
| Discounts for shoppers at Copper Kettle | خصومات للمتسوّقين في Copper Kettle |
| Add coupon | أضِف قسيمة |
| Last used | آخر استخدام |
| $32.20 off | خصم 32.20 US$ |
| Your 6 coupons | قسائمك الست |
| Active, Scheduled, Limit reached | فعّالة، مجدولة، بلغت الحد |
| Expired, Off | منتهية، متوقفة |
| All coupons | كل القسائم |
| Code, Discount, Minimum subtotal | الرمز، الخصم، الحد الأدنى للمجموع الفرعي |
| Dates, Used, Status | التواريخ، الاستخدام، الحالة |
| 10% off | خصم 10% |
| Nov 20 to Dec 31 | من 20 نوفمبر إلى 31 ديسمبر |
| From Dec 1, Any time | ابتداءً من 1 ديسمبر، في أي وقت |
| 4 of 50 | 4 من 50 |
| No minimum, no limit | بلا حد أدنى، بلا حد |
| Edit, Turn off, Turn on, Delete | عدّل، أوقِف، فعّل، احذف |
| Delete NEWYEAR15? | هل تريد حذف NEWYEAR15؟ |
| Nobody has used this coupon. It is deleted for good, and this can't be undone. | لم يستخدم أحد هذه القسيمة. ستُحذف نهائيًا، ولا يمكن التراجع عن ذلك. |
| Delete coupon, Keep coupon | احذف القسيمة، أبقِ القسيمة |
| NEWYEAR15 deleted | حُذفت NEWYEAR15 |
| An order already used NEWYEAR15, so it can't be deleted. We turned it off instead. | استُخدمت NEWYEAR15 في أحد الطلبات، لذلك لا يمكن حذفها. أوقفناها بدلًا من ذلك. |
| NEWYEAR15 wasn't deleted. Try again. | لم تُحذف NEWYEAR15. حاول مجددًا. |
| How coupons work | كيف تعمل القسائم |
| Each customer can use a coupon one time. | يستطيع كل عميل استخدام القسيمة مرة واحدة. |
| The discount comes off the items, before shipping and tax. | يُخصم المبلغ من قيمة القطع، قبل الشحن والضريبة. |
| Your codes don't work in other stores. | لا تعمل رموزك في المتاجر الأخرى. |
| What shoppers see at checkout | ما يراه المتسوّقون عند الدفع |
| Back to coupons | العودة إلى القسائم |
| Edit KILN10 | عدّل KILN10 |
| The code and type can't be changed. | لا يمكن تغيير الرمز والنوع. |
| You can't change the code or type later. | لا يمكنك تغيير الرمز أو النوع لاحقًا. |
| Letters, numbers, - and _. Always in capitals. | حروف لاتينية وأرقام و- و_. تُكتب الحروف كبيرة دائمًا. |
| Type, Percentage, Fixed amount, Amount | النوع، نسبة مئوية، مبلغ ثابت، المبلغ |
| Rules | الشروط |
| Counted before the discount. | يُحسب قبل الخصم. |
| Start date, End date | تاريخ البداية، تاريخ النهاية |
| Usage limit | حد الاستخدام |
| 4 used so far, 46 left. | استُخدمت 4 مرات، وبقيت 46 مرة. |
| Coupon is on | القسيمة فعّالة |
| What KILN10 does to a real cart | أثر KILN10 في سلة حقيقية |
| Without the coupon, With KILN10 | من دون القسيمة، مع KILN10 |
| Customer pays | يدفع العميل |
| Customer pays $21.71 less | يدفع العميل أقل بمقدار 21.71 US$ |
| Your share is $330.88 | حصتك 330.88 US$ |
| Free shipping starts at $300.00, so the customer pays $15.00 for shipping. | يبدأ الشحن المجاني من 300.00 US$، لذلك يدفع العميل 15.00 US$ للشحن. |
| If an order ends without a payment, the customer can use the coupon again. | إذا انتهى الطلب من دون دفع، يستطيع العميل استخدام القسيمة مجددًا. |
| If a paid order is cancelled, the coupon stays used. | إذا أُلغي طلب مدفوع، تبقى القسيمة مستخدمة. |
| Changes apply to new orders only | تسري التغييرات على الطلبات الجديدة فقط |
| Discard, Save changes | تجاهل التغييرات، احفظ التغييرات |
| You already have a coupon with the code KILN10. Choose another code. | لديك قسيمة بالرمز KILN10. اختر رمزًا آخر. |

## Good to know

**Sample data:** KILN10, its 10% and order CH-000120 are shared with the other briefs. Its minimum of $50.00 follows the error text in build notes 3. Its dates, limit and number of uses are invented, and so are the other five coupons.

**What the backend plan defines** (`backend/specs/001-commercehub-platform/contracts/vendor.md`). None of it is in `docs/APIs/api_v1.json` yet:

| Action | Endpoint |
|---|---|
| List, with the number of uses | `GET /api/vendor/coupons?page=` |
| Add | `POST /api/vendor/coupons` |
| Edit, turn on, turn off | `PATCH /api/vendor/coupons/{id}`, every field except `code` and `type` |
| Delete | `DELETE /api/vendor/coupons/{id}`: deletes a coupon that was never used, otherwise turns it off |

Percentages are sent in hundredths (10% is 1000), money in cents, and times in UTC.

**What is still missing for these pages:**

- **One coupon by its id,** for opening the Edit page directly. The plan has only the list.
- **The result of deleting.** The plan gives `204` for a deleted coupon, but not the answer when the coupon was turned off instead. The page needs it to show the right message.
- **The number of coupons per status,** for "Your 6 coupons". The list comes in pages, so the page can't count them itself.
- **The last order with a coupon,** for "Last used", for the date on the Edit page and for the example cart. The order list has no coupon code and no filter for it.
- **Both receipts for the example cart,** worked out with the server's money rules, so the rules aren't written twice. The checkout quote can't be used, because it reads the customer's own cart.
- **The reason a code is refused at checkout.** The API has one code, `COUPON_INVALID`, for an unknown, inactive, expired or full coupon and for a subtotal that is too low. The separate messages in build notes 3 need the reason.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **Dates use the time zone of the seller's browser,** and the whole end date counts. The page sends exact times in UTC. The database needs no new field.
- **10 rows per page,** as on Orders. The API allows up to 100 and uses 20 when nothing is asked, so the page asks for 10.
- **When two statuses fit,** the order is Off, Expired, Limit reached, Scheduled, Active. The first one is what the seller must change first.
- **No highest discount.** The PRD has none. The only cap is the subtotal.

**Not in the PRD:** deleting a coupon comes from the backend plan. Suggestions of this design are "Last used", "Your 6 coupons", the checkout preview, the example with two receipts and the seller's share, and "Copy code" before the first use.
