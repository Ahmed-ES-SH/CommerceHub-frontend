# Build notes 21: Newsletter subscribers and Unsubscribe

For the developer, **not for Stitch**. This is the content for the states, mobile layout and Arabic text of these pages. No separate designs are needed.

Subscribers belongs to the vendor dashboard. Unsubscribe is a public page in the website area, with the website header and footer.

## Subscribers

- The list shows people who are subscribed now, newest first, 10 per page. The page number is kept in the page address.
- Someone who unsubscribed disappears from the list, the count and the file. If they sign up again, they come back with the new date.
- The number in the dark panel is the same as in "Showing 1 to 10 of 37". For one person: "1 subscriber".
- Emails are plain text, not links. A long email wraps inside its row.
- "Edit this section" opens the Landing page builder (brief 19) with the Newsletter section selected. The preview shows the texts of the published section.

| State | What the page shows |
|---|---|
| No subscribers, Newsletter section on the published page | Hide both top panels, the list and the file panel. Title: "No subscribers yet". Text: "Shoppers can sign up in the Newsletter section of your landing page." Keep the preview. No export button |
| No subscribers, no Newsletter section | Title: "No subscribers yet". Text: "Add the Newsletter section to your landing page, so shoppers can sign up." #ffc531 button: "Add Newsletter section". It opens the builder with the section added to the draft |
| Subscribers, but the section was removed | The preview panel says "Shoppers can't sign up right now. Your landing page has no Newsletter section." Outlined button: "Add Newsletter section" |
| Loading | Grey rows in the list. The number stays empty, never 0 |
| Could not load | "Your subscribers didn't load. Try again." Button: "Try again" |
| Store waiting for review | Same as no subscribers, plus: "Sign-up opens when your store is approved." |
| Store suspended | The list and the export still work, because they only read data. The preview panel says "Shoppers can't sign up while your store is suspended." |

## The CSV file

- "Export CSV" downloads every current subscriber, not only the page on screen. No dialog.
- File name: `copper-kettle-subscribers-2026-12-12.csv`
- Encoding: UTF-8 with a byte order mark, so Excel reads it correctly
- Columns: `email`, `subscribed_at` (date and time in UTC), `unsubscribe_url`. The column names stay in English in both languages, so email tools recognize them.
- **While preparing:** the button shows a small spinner with "Preparing file…". **Done:** the message "File with 37 subscribers downloaded". **Failed:** "The file wasn't created. Try again."
- The file is a copy. People who unsubscribe later are still in an old file. Show this under the file preview after the first export: "Export a new file before each newsletter, so people who unsubscribed are left out."

## Unsubscribe

The link is in the CSV file, one for each person. It carries the store, the email and a signature, and it never expires.

- **Opening the page changes nothing.** Only the "Unsubscribe" button does, because some email programs open links by themselves.
- No sign-in is needed. A signed-in person sees their normal header, and the page works the same.
- The email on the page comes from the link, also when another person is signed in.
- "Keep getting emails" goes to the store's page and changes nothing.
- **Never show whether the address was on the list.** An address that is unknown or already unsubscribed gets the same page and the same success text.
- The address is in the link, so don't pass it on: no analytics on this page, `Referrer-Policy: no-referrer`, and `noindex`.
- The four products are the first four that can be bought in the store's normal order. Hide the section when there are fewer than four.

**While sending:** "Unsubscribe" shows a small spinner with "Unsubscribing…", and both buttons are locked.

**Unsubscribed.** Same page, with these changes:

- Awning: "You're unsubscribed", with "Copper Kettle's newsletter stops here."
- White panel: a large check icon, "mona.hassan@example.com is off the list", and "Copper Kettle sends its emails with its own tool. One that is already on its way may still arrive."
- Buttons: #ffc531 "Visit Copper Kettle", outlined "Go to the home page"
- The heading gets the focus, so a screen reader reads the result
- Reloading the page shows the question again. Pressing "Unsubscribe" again is safe.

**Invalid link.** The signature is wrong or a part of the link is missing, and the API answers `403`. Don't name a store or show an email, because the link can't be trusted:

- Awning: "This unsubscribe link doesn't work", with "Part of the link may be missing."
- One white panel: "Nothing was changed. Open the link again from the email, or copy the whole link into your browser." and "If it still doesn't work, use the link in a newer email from the same store."
- Buttons: #ffc531 "Go to the home page"
- Fill the page with the row "More fronts on the street" from the Cart page, so it doesn't look empty

**Didn't work:** the page stays as it is, with this above the buttons, in #b42318 with an icon: "Nothing was changed. Something went wrong on our side. Try again." Don't say "You're still subscribed", because that could be wrong and would show who is on the list.

**Too many tries:** "Wait a minute, then press Unsubscribe again."

**Store suspended:** unsubscribing still works. Hide "Visit store", the products and "Keep getting emails", and show the shop window with its shutter down. After unsubscribing, the main button is "Go to the home page".

**Store deleted:** its list no longer exists. Show "You're unsubscribed" without a store name: "This store has closed, and its list was deleted."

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
| Keep getting emails | أبقِ الرسائل |
| What changes, and what doesn't | ما الذي يتغيّر وما الذي يبقى |
| You still get emails about orders you place. | ستظل تصلك رسائل عن طلباتك. |
| Newsletters from other stores don't change. | لا تتغيّر نشرات المتاجر الأخرى. |
| You can sign up again on Copper Kettle's page. | يمكنك الاشتراك مجددًا من صفحة Copper Kettle. |
| On the shelf at Copper Kettle | على رفوف Copper Kettle |
| You're unsubscribed | أُلغي اشتراكك |
| This unsubscribe link doesn't work | رابط إلغاء الاشتراك لا يعمل |
| Nothing was changed. | لم يتغيّر شيء. |
| Go to the home page | اذهب إلى الصفحة الرئيسية |
| Nothing was changed. Something went wrong on our side. Try again. | لم يتغيّر شيء. حدث خطأ من جهتنا. حاول مجددًا. |

## Good to know

**Sample data:** the number 37 and all sign-up dates are invented. Eight of the ten addresses belong to customers from the Orders brief. Hannah Weber and Maya Lind are invented, and so is the subscription of Mona Hassan. The admin pages may show the number 37 for Copper Kettle, but never the emails.

**What the backend plan defines** (`vendor.md` and `public.md` in `backend/specs/001-commercehub-platform/contracts/`). None of it is in `docs/APIs/api_v1.json` yet:

| Action | Endpoint |
|---|---|
| List | `GET /api/vendor/newsletter-subscribers?page=`, with `email`, `subscribed_at` and `is_customer` |
| Export | `GET /api/vendor/newsletter-subscribers/export`, with the three columns above |
| Open the unsubscribe page | `GET /api/newsletter/unsubscribe?store=&email=&signature=`, with the store's name and the email |
| Unsubscribe | `POST /api/newsletter/unsubscribe` with the same values. The answer is the same for an unknown address |

- The number 37 is the total that comes with the list, and the latest sign-up is its first row.
- `is_customer` isn't shown in this design.
- A suspended store can still list and export, because the plan blocks only changes.

**What is still missing for these pages:**

- **The store's look and products on Unsubscribe.** The API returns only the store's name. The page also needs its web address, colors, typeface, description and status. With the web address, the rest can come from `GET /api/stores/{slug}` and its product list. For a suspended store these give no data, so the colors and status must come with the unsubscribe answer.
- **Until that exists,** show the page with the store's name in the awning and the white panel, and without the shop window's colors, "Visit store" and the products.
- **The page behind the link.** The plan signs the API address. The link in the CSV file must open this website page instead, which passes the three values on to the API unchanged.

**Decided** (see [DECISIONS.md](../DECISIONS.md)):

- **Unsubscribing always works,** also for a suspended or deleted store. For a deleted store, the API answers with success and no name. The PRD already gives success for an unknown address (US-NEWS-02).
- **Unsubscribing gets a limit** of 20 tries an hour for each visitor, like signing up. It must be high enough that nobody is stopped from leaving a list.
- **10 rows per page,** as on Orders. The page asks the API for 10.

**The built newsletter box** doesn't save addresses yet. It says "This demo keeps no address." Change that text when subscribing works.

**Suggestions that aren't in the PRD:** the three steps, the preview of the newsletter box, the file preview, "Keep getting emails", and the three panels and four products on Unsubscribe.
