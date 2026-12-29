# Build notes 21: Newsletter subscribers and Unsubscribe

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

Subscribers belongs to the vendor dashboard. Unsubscribe is a public page in the website area, with the website header and footer.

Both are connected to the API (plan 13, built, not merged yet), and their `?mock=` review states are gone.

## Subscribers

- The list shows people who are subscribed now, newest first, 10 per page. The page number is kept in the page address.
- Someone who unsubscribed disappears from the list, the count and the file. If they sign up again, they come back with the new date.
- The line under the title says "37 people asked for news from Copper Kettle. Latest sign-up {date}." It counts everyone, whatever is searched.
- "Search by email" keeps the word in the page address. It says "2 people found", or "No one matches that search" with "Show everyone".
- Emails are plain text, not links. A long email wraps inside its row.
- "Edit this section" opens the Landing page builder (brief 19) with the Newsletter section selected. The preview shows the texts of the published section.

| State | What the page shows |
|---|---|
| No subscribers, Newsletter section on the published page | Hide both top panels, the list and the file panel. Title: "No subscribers yet". Text: "Shoppers can sign up in the Newsletter section of your store page." Keep the preview. No export button |
| No subscribers, no Newsletter section | Title: "No subscribers yet". Text: "Add the Newsletter section to your store page, so shoppers can sign up." #ffc531 button: "Add Newsletter section". It opens the builder with the section added to the draft |
| Subscribers, but the section was removed | The preview panel says "Shoppers can't sign up right now. Your store page has no Newsletter section." Outlined button: "Add Newsletter section" |
| Loading | Grey rows in the list. The number stays empty, never 0 |
| Could not load | "Your subscribers didn't load. Try again." Button: "Try again" |
| Store waiting for review or not approved | Same as no subscribers, plus: "Sign-up opens when your store is approved." |
| Store suspended | The list and the export still work, because they only read data. The preview panel says "Shoppers can't sign up while your store is suspended." With no subscribers, the empty panel says it, without a button |

## The CSV file

- "Export CSV" downloads every current subscriber, not only the page on screen. No dialog.
- File name: `copper-kettle-subscribers-2026-12-12.csv`
- Encoding: UTF-8 with a byte order mark, so Excel reads it correctly
- Columns: `email`, `subscribed_at` (date and time in UTC), `unsubscribe_url`. The column names stay in English in both languages, so email tools recognize them.
- The demo seller sees only `@example.com` addresses. The others are hidden, on the page and in the file, and have no link.
- **While preparing:** the button shows a small spinner with "Preparing file…". **Done:** the message "File with 37 subscribers downloaded", or "File downloaded" if the count is unknown. **Failed:** "The file wasn't created. Try again."
- The file is a copy. People who unsubscribe later are still in an old file. Show this under "What's in the file" after the first export: "Export a new file before each newsletter, so people who unsubscribed are left out."

## Unsubscribe

The link is in the CSV file, one for each person. It carries the store's id, the email and a signature, has no language, and never expires.

- **Opening the page changes nothing.** Only the "Unsubscribe" button does, because some email programs open links by themselves.
- No sign-in is needed. A signed-in person sees their normal header, and the page works the same.
- The email on the page comes from the link, also when another person is signed in.
- "Keep my subscription and visit Copper Kettle" goes to the store's page and changes nothing. After a try that didn't succeed, it says "Visit Copper Kettle".
- **Never show whether the address was on the list.** An address that is unknown or already unsubscribed gets the same page and the same success text.
- The address is in the link, so don't pass it on: no analytics on this page, `Referrer-Policy: no-referrer`, and `noindex`.
- The four products are the first four that can be bought in the store's normal order. Hide the section when there are fewer than four.
- The shop window shows the store's own photo. A store without one, as every real store is, shows no photo, and the panel stands in the middle of the window.

**While sending:** "Unsubscribe" shows a small spinner with "Unsubscribing…", and both buttons are locked.

**Unsubscribed.** Same page, with these changes:

- Awning: "You're unsubscribed", with "Copper Kettle's newsletter stops here."
- White panel: a large check icon, "mona.hassan@example.com is off the list", and "Copper Kettle sends its emails with its own tool. One that is already on its way may still arrive."
- Buttons: #ffc531 "Visit Copper Kettle", outlined "Go to the home page"
- The heading gets the focus, so a screen reader reads the result
- Reloading the page shows the question again. Pressing "Unsubscribe" again is safe.

**Invalid link.** The signature is wrong or a part of the link is missing, and the API answers `403`, when the page opens or on "Unsubscribe". Don't name a store or show an email, because the link can't be trusted:

- Awning: "This unsubscribe link doesn't work", with "It may be incomplete or no longer valid."
- One white panel: "Open the link again from the email, or copy the whole link into your browser." and "If it still doesn't work, use the link in a newer email from the same store."
- Buttons: #ffc531 "Go to the home page"
- Fill the page with the row "More fronts on the street" from the Cart page, so it doesn't look empty

**Couldn't check the link** (no usable answer when the page opens): awning "Unsubscribe from a newsletter", and a panel "We couldn't check this link", "Try again in a minute.", with "Try again". It never says that the link is wrong. After too many tries, the panel says "Too many tries" and how long to wait.

**No answer to "Unsubscribe":** the page stays as it is, with this above the button, in #b42318 with an icon: "We couldn't confirm it. Press Unsubscribe again." Don't say "You're still subscribed", because that could be wrong and would show who is on the list.

**Too many tries on the button:** "Too many tries. Wait a minute, then press Unsubscribe again.", or the number of minutes.

**Store suspended:** unsubscribing still works. Hide "Visit store", the products and the link to the store, and show the closed shop with its shutter down and the panel under it (build notes 15). After unsubscribing, the main button is "Go to the home page".

**Store deleted:** its list no longer exists. The page opens on "You're unsubscribed" without a store name: "This store has closed, and its list was deleted."

## Mobile

- **Subscribers:** one column: the number, then "Export CSV" at full width, the three steps from top to bottom, the list, the preview. The file panel becomes one line: "The file has the email, the sign-up date and an unsubscribe link for each person." In the list, the date is under the email.
- **Unsubscribe:** one column: awning, name band, white panel, photo. Both buttons are visible without scrolling on a 360 × 740 screen. A long email wraps. The products are two by two.
- Nothing scrolls sideways, and everything that can be tapped is at least 44px tall

## Arabic

Mirror the whole layout. Emails, the file preview and the web address always read left to right. Store and product names keep their own script. Use Western digits. Write prices like this: 26.00 US$

The unsubscribe link has no language of its own. The page opens in the visitor's saved language, then the browser's language, then English.

| English | Arabic |
|---|---|
| Subscribers | المشتركون |
| People who asked for news from Copper Kettle | أشخاص طلبوا أخبار Copper Kettle |
| Export CSV | صدّر ملف CSV |
| 37 subscribers | 37 مشتركًا |
| Latest sign-up on Dec 11, 2026 | آخر اشتراك في 11 ديسمبر 2026 |
| Write to them with your own email tool | راسلهم بأداة البريد التي تستخدمها |
| CommerceHub collects the emails for you, but doesn't send newsletters. | يجمع CommerceHub عناوين البريد لك، لكنه لا يرسل النشرات البريدية. |
| Export your list | صدّر قائمتك |
| You get a CSV file with every subscriber. | تحصل على ملف CSV فيه كل المشتركين. |
| Open it in your email tool | افتحها في أداة البريد |
| Most tools can import a CSV file. | تستطيع معظم الأدوات استيراد ملف CSV. |
| Add the unsubscribe link | أضِف رابط إلغاء الاشتراك |
| Each person has their own link in the file. | لكل شخص رابط خاص به في الملف. |
| Your list, Newest first | قائمتك، الأحدث أولًا |
| Email, Signed up, Unsubscribe link | البريد الإلكتروني، تاريخ الاشتراك، رابط إلغاء الاشتراك |
| Showing 1 to 10 of 37 | المعروض 1 إلى 10 من 37 |
| Where shoppers sign up | أين يشترك المتسوّقون |
| Edit this section | عدّل هذا القسم |
| What's in the file | محتوى الملف |
| Only people who are subscribed now. Anyone who unsubscribed is left out. | المشتركون حاليًا فقط. لا يشمل الملف من ألغى اشتراكه. |
| No subscribers yet | لا مشتركين بعد |
| Add Newsletter section | أضِف قسم النشرة البريدية |
| Stop emails from Copper Kettle? | هل تريد إيقاف رسائل Copper Kettle؟ |
| One click is enough. You don't need to sign in. | تكفي ضغطة واحدة، ولا حاجة إلى تسجيل الدخول. |
| This address leaves the list | سيُحذف هذا العنوان من القائمة |
| You won't get Copper Kettle's newsletter anymore. | لن تصلك نشرة Copper Kettle بعد الآن. |
| Unsubscribe | ألغِ الاشتراك |
| Keep my subscription and visit Copper Kettle | أبقِ اشتراكي وزُر Copper Kettle |
| What changes, and what doesn't | ما الذي يتغيّر وما الذي يبقى |
| You still get emails about orders you place. | ستظل تصلك رسائل عن طلباتك. |
| Newsletters from other stores don't change. | لا تتغيّر نشرات المتاجر الأخرى. |
| You can sign up again on Copper Kettle's page. | يمكنك الاشتراك مجددًا من صفحة Copper Kettle. |
| On the shelf at Copper Kettle | على رفوف Copper Kettle |
| You're unsubscribed | أُلغي اشتراكك |
| This unsubscribe link doesn't work | رابط إلغاء الاشتراك لا يعمل |
| Go to the home page | اذهب إلى الصفحة الرئيسية |
| We couldn't confirm it. Press Unsubscribe again. | تعذّر علينا تأكيد ذلك. اضغط «ألغِ الاشتراك» مرة أخرى. |
| We couldn't check this link | تعذّر التحقق من هذا الرابط |
| Try again in a minute. | حاول مرة أخرى بعد دقيقة. |

## Good to know

**Data:** both pages use the API, described in the backend's `public.md` (Newsletter) and `vendor.md` (Newsletter subscribers), in `backend/specs/001-commercehub-platform/contracts/`. The number 37 and the addresses in this brief are examples. The admin pages show how many subscribers a store has, never the emails. A suspended store can still list and export.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **Unsubscribing always works,** also for a suspended or deleted store. For a deleted store, the API answers with success and no name. The PRD already gives success for an unknown address (US-NEWS-02).
- **Unsubscribing gets a limit** of 20 tries an hour for each visitor, like signing up. It must be high enough that nobody is stopped from leaving a list. Only pressing the button counts; opening the page has its own limit of 60 a minute.
- **10 rows per page,** as on Orders. The page asks the API for 10.

**Suggestions that aren't in the PRD:** the three steps, the preview of the newsletter box, "What's in the file", the link that keeps the subscription, and the three panels and four products on Unsubscribe.
